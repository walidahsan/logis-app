/** Text may contain **bold** and [links](https://example.com). */
export type Block =
  string | { subheading: string } | { list: string[] } | { table: { head: string[]; rows: string[][] } };

export type LegalDocument = {
  title: string;
  updated: string;
  intro: string[];
  sections: { title: string; blocks: Block[] }[];
};
