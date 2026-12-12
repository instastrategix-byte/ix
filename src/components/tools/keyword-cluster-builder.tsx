"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Network, Sparkles, X, Trash2, Search } from "lucide-react";
import { clusterKeywords, parseKeywordList, type Cluster } from "@/lib/tools/keyword-cluster";
import { toCsv } from "@/lib/tools/csv";
import {
  ActionButton,
  CopyButton,
  DownloadButton,
  EmptyState,
  ErrorBox,
  Explain,
  Formula,
  Panel,
  ResetButton,
  Stat,
  TextAreaField,
  Workspace,
} from "./tool-ui";

const MAX_KEYWORDS = 5000;

export function KeywordClusterBuilderTool() {
  const [input, setInput] = useState("");
  const [threshold, setThreshold] = useState(0.4);
  const [clusters, setClusters] = useState<Cluster[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState("");
  const [builtWith, setBuiltWith] = useState<number | null>(null);

  const parsed = useMemo(() => parseKeywordList(input), [input]);

  const build = () => {
    setError(null);
    if (parsed.length < 2) {
      setError("Add at least two keywords, one per line (commas and tabs also work).");
      return;
    }
    if (parsed.length > MAX_KEYWORDS) {
      setError(`That's ${parsed.length.toLocaleString()} keywords. The limit is ${MAX_KEYWORDS.toLocaleString()} per run to keep your browser responsive.`);
      return;
    }
    setClusters(clusterKeywords(parsed, threshold));
    setBuiltWith(threshold);
  };

  const reset = () => {
    setInput("");
    setClusters(null);
    setError(null);
    setFilter("");
    setBuiltWith(null);
  };

  const update = (fn: (c: Cluster[]) => Cluster[]) => setClusters((c) => (c ? fn(c).filter((x) => x.keywords.length > 0) : c));

  const moveKeyword = (keyword: string, fromId: string, toId: string) => {
    update((cs) => {
      let next = cs.map((c) => (c.id === fromId ? { ...c, keywords: c.keywords.filter((k) => k !== keyword) } : c));
      if (toId === "__new") {
        next = [...next, { id: `n${Date.now()}`, name: keyword, keywords: [keyword], sharedTerms: [] }];
      } else {
        next = next.map((c) => (c.id === toId ? { ...c, keywords: [...c.keywords, keyword] } : c));
      }
      return next;
    });
  };

  const csv = useMemo(() => {
    if (!clusters) return "";
    const rows: (string | number)[][] = [["cluster", "keyword", "cluster_size", "shared_terms"]];
    for (const c of clusters) for (const k of c.keywords) rows.push([c.name, k, c.keywords.length, c.sharedTerms.join(" ")]);
    return toCsv(rows);
  }, [clusters]);

  const plain = useMemo(
    () => (clusters ? clusters.map((c) => `${c.name}\n${c.keywords.map((k) => `  - ${k}`).join("\n")}`).join("\n\n") : ""),
    [clusters]
  );

  const visible = useMemo(() => {
    if (!clusters) return [];
    const q = filter.trim().toLowerCase();
    if (!q) return clusters;
    return clusters.filter((c) => c.name.toLowerCase().includes(q) || c.keywords.some((k) => k.toLowerCase().includes(q)));
  }, [clusters, filter]);

  const singletons = clusters?.filter((c) => c.keywords.length === 1).length ?? 0;
  const totalKw = clusters?.reduce((n, c) => n + c.keywords.length, 0) ?? 0;

  return (
    <Workspace
      input={
        <Panel title="Keywords" actions={<ResetButton onReset={reset} disabled={!input && !clusters} />}>
          <div className="space-y-5">
            <TextAreaField
              label="Keyword list"
              rows={12}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={"running shoes\nbest running shoes\ntrail running shoes\nrunning shoes for women\nhow to clean running shoes"}
              hint="One per line. Duplicates are removed (case-insensitive)."
              aside={`${parsed.length.toLocaleString()} unique`}
            />
            <div>
              <div className="mb-2 flex items-center justify-between text-sm">
                <label htmlFor="cluster-threshold" className="font-medium">
                  Similarity threshold
                </label>
                <span className="tabular-nums text-muted-foreground">{threshold.toFixed(2)}</span>
              </div>
              <input
                id="cluster-threshold"
                type="range"
                min={0.15}
                max={0.9}
                step={0.05}
                value={threshold}
                onChange={(e) => setThreshold(Number(e.target.value))}
                className="w-full accent-foreground"
                aria-describedby="cluster-threshold-hint"
              />
              <p id="cluster-threshold-hint" className="mt-1 flex justify-between text-xs text-muted-foreground">
                <span>Looser, bigger clusters</span>
                <span>Tighter, smaller clusters</span>
              </p>
            </div>
            <ActionButton variant="solid" icon={Sparkles} onClick={build} disabled={parsed.length === 0}>
              {clusters ? "Rebuild clusters" : "Build clusters"}
            </ActionButton>
            {clusters && builtWith !== threshold && (
              <p className="text-xs text-muted-foreground">Threshold changed. Rebuild to apply it — this replaces any manual edits.</p>
            )}
            {error && <ErrorBox title="Can't build clusters yet">{error}</ErrorBox>}
          </div>
        </Panel>
      }
      output={
        !clusters ? (
          <>
            <EmptyState
              icon={Network}
              title="Paste keywords, then build clusters"
              description="Keywords that share enough meaningful words are grouped together. You can then rename clusters, move keywords between them and export to CSV."
            />
            <Method />
          </>
        ) : (
          <>
            <div className="grid grid-cols-3 gap-3">
              <Stat label="Keywords" value={totalKw.toLocaleString()} />
              <Stat label="Clusters" value={clusters.length.toLocaleString()} emphasis />
              <Stat label="Unclustered" value={singletons.toLocaleString()} hint="Single-keyword groups" />
            </div>

            <Panel
              title="Clusters"
              description="Rename a cluster by editing its name. Use the menu on a keyword to move it."
              actions={
                <>
                  <CopyButton text={plain} label="Copy" />
                  <DownloadButton filename="keyword-clusters.csv" content={csv} mime="text/csv" label="Export CSV" />
                </>
              }
            >
              <div className="relative mb-4">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-icon" />
                <input
                  type="search"
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  placeholder="Filter clusters"
                  aria-label="Filter clusters"
                  className="h-10 w-full rounded-full border border-border bg-background/60 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-ring/25"
                />
              </div>
              {visible.length === 0 && <p className="text-sm text-muted-foreground">No clusters match “{filter}”.</p>}
              <div className="grid gap-3 md:grid-cols-2">
                <AnimatePresence initial={false}>
                  {visible.map((c) => (
                    <motion.article
                      key={c.id}
                      layout
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.2 }}
                      className="rounded-3xl border border-border bg-muted/20 p-4"
                    >
                      <div className="flex items-center gap-2">
                        <input
                          value={c.name}
                          onChange={(e) => update((cs) => cs.map((x) => (x.id === c.id ? { ...x, name: e.target.value } : x)))}
                          aria-label={`Cluster name for ${c.name}`}
                          className="min-w-0 flex-1 rounded-xl border border-transparent bg-transparent px-2 py-1 text-sm font-semibold hover:border-border focus:border-border focus:outline-none focus:ring-2 focus:ring-ring/25"
                        />
                        <span className="rounded-full bg-foreground px-2 py-0.5 text-[11px] font-medium tabular-nums text-background">{c.keywords.length}</span>
                        <button
                          type="button"
                          onClick={() => update((cs) => cs.filter((x) => x.id !== c.id))}
                          aria-label={`Delete cluster ${c.name}`}
                          className="rounded-full p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      {c.sharedTerms.length > 0 && (
                        <p className="mt-1 px-2 text-[11px] text-muted-foreground">Shared: {c.sharedTerms.join(", ")}</p>
                      )}
                      <ul className="mt-3 space-y-1">
                        {c.keywords.map((k) => (
                          <li key={k} className="group flex items-center gap-2 rounded-xl px-2 py-1 text-sm hover:bg-muted/50">
                            <span className="min-w-0 flex-1 truncate" title={k}>{k}</span>
                            <select
                              value=""
                              onChange={(e) => e.target.value && moveKeyword(k, c.id, e.target.value)}
                              aria-label={`Move “${k}” to another cluster`}
                              className="w-24 shrink-0 cursor-pointer rounded-lg border border-border bg-background px-1.5 py-0.5 text-[11px] text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/25"
                            >
                              <option value="">Move…</option>
                              {clusters
                                .filter((x) => x.id !== c.id)
                                .map((x) => (
                                  <option key={x.id} value={x.id}>
                                    {x.name.slice(0, 40)}
                                  </option>
                                ))}
                              <option value="__new">+ New cluster</option>
                            </select>
                            <button
                              type="button"
                              onClick={() => update((cs) => cs.map((x) => (x.id === c.id ? { ...x, keywords: x.keywords.filter((y) => y !== k) } : x)))}
                              aria-label={`Remove “${k}”`}
                              className="rounded-full p-1 text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            >
                              <X className="h-3.5 w-3.5" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    </motion.article>
                  ))}
                </AnimatePresence>
              </div>
            </Panel>
            <Method />
          </>
        )
      }
    />
  );
}

function Method() {
  return (
    <Explain title="How clusters are formed">
      <p>Each keyword is lower-cased, stop words (“for”, “the”, “how”…) are removed and words are lightly stemmed, so “shoes” and “shoe” match.</p>
      <Formula>similarity = shared stems ÷ all distinct stems (Jaccard index)</Formula>
      <p>Keywords are processed shortest first. Each joins the cluster with the highest average similarity to its members, if that average meets your threshold; otherwise it starts a new cluster. The shortest keyword becomes the cluster name.</p>
      <p>This method groups by shared words only. It does not use live search results or volumes, so synonyms with no words in common stay apart.</p>
    </Explain>
  );
}
