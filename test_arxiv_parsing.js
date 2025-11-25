const { XMLParser } = require("fast-xml-parser");

const xmlData = `<?xml version='1.0' encoding='UTF-8'?>
<feed xmlns:opensearch="http://a9.com/-/spec/opensearch/1.1/" xmlns:arxiv="http://arxiv.org/schemas/atom" xmlns="http://www.w3.org/2005/Atom">
  <id>https://arxiv.org/api/9HRpKCx6jlXPrdxyJFXbVvk/4sg</id>
  <title>arXiv Query: search_query=all:artificial OR all:intelligence&amp;id_list=&amp;start=0&amp;max_results=5</title>
  <updated>2025-11-25T19:12:41Z</updated>
  <entry>
    <id>http://arxiv.org/abs/2110.01831v1</id>
    <title>The Artificial Scientist</title>
    <summary>Summary text here.</summary>
    <author>
      <name>Michael Timothy Bennett</name>
    </author>
  </entry>
</feed>`;

const parser = new XMLParser({
    ignoreAttributes: false,
    attributeNamePrefix: "",
});
const jsonObj = parser.parse(xmlData);

console.log("Feed keys:", Object.keys(jsonObj));
if (jsonObj.feed) {
    console.log("Feed entry:", jsonObj.feed.entry);
} else {
    console.log("Feed property not found!");
}
