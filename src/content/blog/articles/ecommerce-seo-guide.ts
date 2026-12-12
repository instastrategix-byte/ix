import type { Article } from "../types";

export const article: Article = {
  slug: "ecommerce-seo-guide",
  title: "Ecommerce SEO: Product and Category Optimisation",
  metaTitle: "Ecommerce SEO: Product and Category Page Optimisation",
  metaDescription:
    "Optimise category and product pages, control faceted navigation, handle out-of-stock items and add product structured data for Google merchant listings.",
  excerpt:
    "A practical guide to the pages that make or break an online shop in search: category and product pages, filters, stock changes, product markup and reviews.",
  category: "SEO",
  primaryKeyword: "ecommerce seo",
  relatedKeywords: [
    "how to optimise product pages for seo",
    "category page seo for online stores",
    "what to do with out of stock product pages",
    "faceted navigation seo",
    "product structured data merchant listings",
    "should i rewrite manufacturer product descriptions",
  ],
  searchIntent: "informational",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  takeaways: [
    "Category pages usually target broader commercial queries; product pages win specific, model-level searches — optimise each for its own job.",
    "Decide deliberately which filter combinations deserve indexable URLs and keep the rest out of the crawl.",
    "Keep temporarily unavailable products live and marked out of stock; handle permanently discontinued ones with a relevant redirect or a 404.",
    "Merchant listing markup applies to pages where shoppers can buy directly and requires a name, image and an Offer with a price above zero.",
  ],
  intro: [
    "An online shop's search visibility rests on two templates. Category pages answer broad shopping searches such as “women's waterproof hiking boots”; product pages answer precise ones such as a model name and size. Most ecommerce SEO problems come from treating the two identically, or from letting filters, variants and stock changes generate thousands of URLs nobody planned.",
    "This guide works through each template, then through the situations specific to retail sites — faceted navigation, out-of-stock and discontinued items, product structured data and reviews. Platform choice and checkout design sit outside its scope; our guide to [ecommerce website development](/blog/ecommerce-website-development) covers those.",
  ],
  body: [
    { type: "h2", text: "Category pages and product pages do different jobs" },
    {
      type: "compare",
      title: "Two templates, two intents",
      left: {
        label: "Category pages",
        items: [
          "Target broader queries where shoppers want to browse options",
          "Value comes from range, filtering and helpful buying guidance",
          "Few in number, so each deserves individual attention",
          "Usually the strongest commercial landing pages on the site",
        ],
      },
      right: {
        label: "Product pages",
        items: [
          "Target specific product, model and variant searches",
          "Value comes from detail: specs, images, price, delivery, reviews",
          "Numerous, so improvements happen mainly through templates",
          "Most exposed to duplication and stock changes",
        ],
      },
    },
    {
      type: "p",
      text: "Before optimising anything, map query types to templates. If a broad term currently lands on a single product, or a model-specific search lands on a category, the page and the query are mismatched — and no amount of copywriting will fix that. Our guide to [keyword research and search intent](/blog/keyword-research-search-intent) explains how to read the results page to decide which template a query wants.",
    },

    { type: "h2", text: "Optimising category pages" },
    {
      type: "p",
      text: "Google's ecommerce documentation describes the structure it finds easiest to follow: menus link to categories, categories to sub-categories, and sub-categories to every product you want indexed. It specifically notes that Googlebot generally does not submit searches, so products reachable only through your site's search box may be missed.",
    },
    {
      type: "ul",
      items: [
        "**Write a specific title and H1** that matches how shoppers phrase the category, not your internal taxonomy name. Check how it will display with our [SEO meta preview tool](/tools/seo-meta-preview).",
        "**Add a short, useful introduction** — what distinguishes the options, who each suits, sizing or compatibility notes. Place longer buying guidance below the product grid so products stay visible.",
        "**Make the product grid crawlable** with standard `<a href>` links to each product.",
        "**Link to sub-categories and related categories** so shoppers and crawlers can move sideways through the range.",
        "**Feature best-sellers from the homepage**, which Google suggests as a way to signal which products matter most.",
      ],
    },
    { type: "h3", text: "Pagination and infinite scroll" },
    {
      type: "p",
      text: "Long categories need pagination that crawlers can follow. Google's [pagination guidance](https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading) asks for sequential `<a href>` links between pages, a unique URL for each (such as `?page=2`), and a self-referencing canonical on each page rather than pointing them all to page one. It confirms Google no longer uses `rel=\"next\"` and `rel=\"prev\"`. Because Googlebot does not click “load more” buttons or trigger scroll events, those patterns need paginated URLs behind them.",
    },

    { type: "h2", text: "Optimising product pages" },
    {
      type: "p",
      text: "Product pages are won or lost on detail. A shopper comparing two models wants dimensions, materials, compatibility, delivery times and returns information without hunting for it. Those same specifics make the page distinct from every other retailer selling the item.",
    },
    { type: "h3", text: "Manufacturer descriptions" },
    {
      type: "p",
      text: "Copying the manufacturer's description onto your product page is the default on most stores, so the same paragraph appears on dozens of competing sites. Google's SEO Starter Guide says duplicate content is not a spam violation, but it gives search engines no reason to prefer your version. Prioritise rewriting for your best-selling and highest-margin products, adding what only you know: fit notes from returns data, compatibility questions customers ask, photos of the product in use.",
    },
    { type: "h3", text: "Variants" },
    {
      type: "p",
      text: "Sizes and colours can live on one page or several. Google's product variants documentation supports both: a single page where parameters such as `?size=small&color=green` preselect a variant, or separate pages per variant. Either way, each variant needs a distinct URL showing the right image, price and availability, and a unique identifier such as a SKU or GTIN. Pick one model per product type and apply it consistently.",
    },

    { type: "h2", text: "Controlling faceted navigation" },
    {
      type: "p",
      text: "Filters are excellent for shoppers and dangerous for crawl efficiency. Colour, size, brand, price band and sort order multiply into a vast number of URLs, and Google's faceted navigation documentation warns that crawlers cannot know whether those URLs are useful without crawling them first. The answer is to decide, filter by filter, which combinations represent real searches.",
    },
    {
      type: "table",
      caption: "Deciding how to treat filter URLs",
      head: ["Filter type", "Example", "Typical treatment"],
      rows: [
        ["Matches a real search with distinct demand", "Boots › Waterproof › Women's", "Indexable static URL with its own title, H1 and intro"],
        ["Useful to shoppers, not a search in itself", "Size 7, under £100", "Crawlable for users but disallowed in robots.txt or kept in a fragment"],
        ["Pure reordering", "Sort by price, newest", "Keep out of crawl; never link as an indexable page"],
        ["Empty or nonsensical combination", "Sandals › Waterproof › Fleece-lined", "Return a 404, as Google recommends"],
      ],
    },
    {
      type: "p",
      text: "For filter URLs you do want indexed, Google recommends the standard `&` separator for parameters and a consistent filter order. Canonical tags and `nofollow` are described as generally less effective long term than robots.txt or fragments for keeping unwanted combinations out of the crawl. Test any robots.txt changes with our [robots.txt validator](/tools/robots-txt-validator) before deploying, and see [website architecture and internal linking](/blog/website-architecture-internal-linking) for how filtered pages fit into the wider structure.",
    },

    { type: "h2", text: "Out-of-stock and discontinued products" },
    {
      type: "answer",
      question: "Should I delete product pages when items go out of stock?",
      text: "No, not if the item is coming back. Google advises keeping the page live and marking it out of stock, because removing it leaves shoppers unsure why it disappeared. For a product discontinued for good, redirect the URL to a genuinely comparable replacement where one exists, or let it return a 404 or 410 if nothing similar remains.",
    },
    {
      type: "table",
      caption: "Stock situations and how to handle them",
      head: ["Situation", "Page", "Structured data and feeds"],
      rows: [
        ["Temporarily out of stock", "Keep live; show restock date or alternatives", "Set availability to OutOfStock or BackOrder"],
        ["Permanently discontinued, close successor exists", "301 to the successor product", "Remove the old item from your Merchant Center data"],
        ["Permanently discontinued, no equivalent", "404 or 410; keep any useful support content elsewhere", "Remove from product data rather than marking out of stock"],
      ],
    },
    {
      type: "callout",
      tone: "warning",
      title: "Avoid redirecting everything to the homepage",
      text: "Google's site move documentation warns against sending many old URLs to an unrelated page such as the homepage. Merchant Center's own guidance is equally clear that products you no longer sell should be removed from your data, not labelled out of stock.",
    },

    { type: "h2", text: "Product structured data and merchant listings" },
    {
      type: "p",
      text: "Google supports two families of product rich results. Product snippets apply to pages that discuss products without selling them, such as editorial reviews. Merchant listing experiences apply to pages where customers can buy directly and can show richer details such as shipping and returns. Google notes that supplying both on-page markup and a Merchant Center feed maximises eligibility and helps it verify your data.",
    },
    {
      type: "ul",
      items: [
        "**Required for merchant listings:** `Product` with `name`, `image` and `offers`, where the offer is a single `Offer` (not `AggregateOffer`) with `price` and `priceCurrency`. The price must be greater than zero.",
        "**Strongly recommended:** `availability`, `itemCondition`, a GTIN or other identifier, `brand`, `sku`, `shippingDetails` and `hasMerchantReturnPolicy`.",
        "**Images:** Google recommends multiple high-resolution images in 16x9, 4x3 and 1x1 ratios, all crawlable and showing the actual product.",
      ],
    },
    {
      type: "p",
      text: "Generate a starting block with our [schema generator](/tools/schema-generator), then validate the live template in Google's Rich Results Test. Our wider [structured data guide](/blog/structured-data-guide) explains what markup can and cannot do.",
    },

    { type: "h2", text: "Customer reviews on product pages" },
    {
      type: "p",
      text: "Reviews add unique, regularly updated text in shoppers' own words, and they answer the questions copywriters miss. Google's review snippet guidelines ask that review markup describe a specific item rather than a category or list, and that pages with multiple individual reviews also include an aggregate rating. The self-serving restriction — no star snippets where a business controls reviews about itself — applies to `LocalBusiness` and `Organization` markup, not to reviews of the products you sell.",
    },
    {
      type: "p",
      text: "If you publish buying guides or product comparisons, Google's advice on writing high-quality reviews applies: show evidence of first-hand use, give measurements where possible, cover strengths and weaknesses, and explain who each option suits.",
    },
  ],
  faqs: [
    {
      question: "Should category pages have text on them?",
      answer:
        "A short, genuinely useful introduction helps shoppers and gives search engines context about the range. Keep it concise above the product grid and put longer buying advice below it. Avoid generic keyword-filled paragraphs that nobody reads.",
    },
    {
      question: "Should filtered pages be indexed?",
      answer:
        "Only those that match real searches with distinct demand, such as a product type combined with a key attribute. Give those clean static URLs and unique titles. Keep sort orders, price bands and other utility filters out of the crawl.",
    },
    {
      question: "Do I need Google Merchant Center if I already have product schema?",
      answer:
        "Not to be eligible for rich results, but Google says using both structured data and a Merchant Center feed maximises eligibility for shopping experiences and helps it verify product information. Most retailers benefit from maintaining both.",
    },
    {
      question: "How do I handle product variants for SEO?",
      answer:
        "Give each variant a distinct URL that preselects it and shows the correct image, price and availability, and mark them up with ProductGroup and hasVariant. Whether variants share one page or have separate pages, apply the same approach across the catalogue.",
    },
  ],
  conclusion: [
    "Ecommerce SEO rewards discipline more than cleverness. Give categories and products their own jobs, decide which filter pages earn a place in the index, handle stock changes predictably and keep product data accurate across your pages and feeds. Done at template level, each fix improves hundreds of pages at once.",
    "Our [ecommerce team](/services/ecommerce) builds and optimises online stores with these patterns in place, and our [SEO specialists](/services/seo) can audit an existing catalogue and prioritise the fixes with the biggest commercial effect.",
  ],
  sources: [
    { title: "Help Google understand your ecommerce site structure", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/specialty/ecommerce/help-google-understand-your-ecommerce-site-structure" },
    { title: "Pagination, incremental page loading, and their impact on Google Search", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading" },
    { title: "Managing crawling of faceted navigation URLs", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/crawling-indexing/crawling-managing-faceted-navigation" },
    { title: "Intro to Product structured data on Google", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/appearance/structured-data/product" },
    { title: "Merchant listing (Product, Offer) structured data", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/appearance/structured-data/merchant-listing" },
    { title: "Product variant (ProductGroup, Product) structured data", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/appearance/structured-data/product-variants" },
    { title: "Pausing or disabling a website", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/crawling-indexing/pause-online-business" },
    { title: "Availability [availability]", publisher: "Google Merchant Center Help", url: "https://support.google.com/merchants/answer/6324448" },
    { title: "Review snippet (Review, AggregateRating) structured data", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/appearance/structured-data/review-snippet" },
    { title: "Write high quality reviews", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/specialty/ecommerce/write-high-quality-reviews" },
    { title: "Site moves with URL changes", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes" },
    { title: "SEO Starter Guide", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide" },
  ],
  related: ["ecommerce-website-development", "website-architecture-internal-linking", "structured-data-guide", "keyword-research-search-intent"],
  services: ["ecommerce", "seo"],
  tools: ["schema-generator", "robots-txt-validator", "seo-meta-preview"],
};
