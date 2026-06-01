import axios from "axios";

export function getDoajQuery(filters) {
  let qDoaj = [];
  if (filters.journalIssn) {
    qDoaj = [
      `bibjson.eissn:${filters.journalIssn} OR bibjson.pissn:${filters.journalIssn}`,
    ];
    return qDoaj.join(" AND ");
  }
  if (filters.journalName) {
    qDoaj.push(`bibjson.title:${filters.journalName}`);
    return qDoaj.join(" AND ");
  }
  if (filters.publisherName) {
    qDoaj.push(`bibjson.publisher.name:${filters.publisherName}`);
  }
  if (filters.APC == "0") {
    qDoaj.push(`bibjson.apc.has_apc:false`);
  } else {
    qDoaj.push(`bibjson.apc.has_apc:true`);
  }
  if (filters.timeToPublication) {
    qDoaj.push(
      `bibjson.publication_time_weeks:[0 TO ${filters.timeToPublication}]`,
    );
  }
  if (filters.keywords && filters.keywords.length > 0) {
    qDoaj.push(`bibjson.keywords:${filters.keywords}`);
  }
  return qDoaj.join(" AND ");
}

export async function getOpenAlexQuery(filters) {
  let qOpenAlex = ["type:journal", "is_in_doaj:false"];
  if (filters.journalIssn) {
    qOpenAlex.push(`issn:${filters.journalIssn}`);
    return qOpenAlex.join(",");
  }
  if (filters.journalName) {
    qOpenAlex.push(`display_name.search:${filters.journalName}`);
    return qOpenAlex.join(",");
  }
  if (filters.publisherName) {
    if (filters.publisherName !== "Any") {
      const res = await axios.get(
        `https://api.openalex.org/publishers?search=${encodeURIComponent(filters.publisherName)}`,
      );
      const pubId = res.data.results[0].id.replace("https://openalex.org/", "");
      qOpenAlex.push(`host_organization.id:${pubId}`);
    }
  }

  if (filters.APC == "0") {
    qOpenAlex.push("apc_usd:null");
  } else if (filters.APC !== "0") {
    qOpenAlex.push(`apc_usd:<${filters.APC}`);
  }

  if (filters.keywordId) {
    qOpenAlex.push(`topics.id:${filters.keywordId}`);
  }

  return qOpenAlex.join(",");
}

export async function getJournalId(journalName) {
  const query = `display_name.search:${journalName}`;
  const url = `https://api.openalex.org/journals?filter=${query}&per-page=1`;
  try {
    const response = await axios.get(url);
    const results = response.data.results;
    if (results.length > 0) {
      return results[0].id.split("/").pop(); // Extract journal ID from the URL
    }
    return null;
  } catch (error) {
    console.error("Error fetching journal ID:", error);
    return null;
  }
}

export function getOpenAlexArticlesQuery(filters) {
  let articlesFilter = [];
  if (filters.title) {
    return `title.search:${filters.title}`;
  }
  if (filters.doi) {
    return `doi:${filters.doi}`;
  }
  if (filters.journal) {
    articlesFilter.push(`locations.source.id:${filters.id}`);
  }
  if (filters.publicationYear) {
    articlesFilter.push(`publication_year:${filters.publicationYear}`);
  }
  if (filters.keywordId) {
    articlesFilter.push(`topics.id:${filters.keywordId}`);
  }

  return articlesFilter.join(",");
}

export async function getArticleByDoi(doi) {
  const response = await axios.get(
    `https://api.openalex.org/works?filter=doi:${doi}&per_page=50&page=1`,
  );
  return response.data.results;
}

// export function getDoajBestJournalQuery(data) {
//   let qDoaj = [];
//   if (data.publisher) {
//     if (data.publisher !== "Any") {
//       qDoaj.push(`bibjson.publisher.name:${data.publisher}`);
//     }
//   }
//   if (data.timeToPublication) {
//     qDoaj.push(
//       `bibjson.publication_time_weeks:[0 TO ${data.timeToPublication}]`,
//     );
//   }
//   if (data.mainTopic) {
//     qDoaj.push(`bibjson.keywords:${data.mainTopic}`);
//   }
//   if (data.maxAPC == "0") {
//     qDoaj.push(`bibjson.apc.has_apc:false`);
//   } else {
//     qDoaj.push(`bibjson.apc.has_apc:true`);
//   }
//   return qDoaj.join(" AND ");
// }

// export async function getOpenAlexBestJournalQuery(data) {
//   let openalex = ["type:journal"];
//   if (data.publisher) {
//     if (data.publisher !== "Any") {
//       const res = await axios.get(
//         `https://api.openalex.org/publishers?search=${data.publisher}`,
//       );
//       const pubId = res.data.results[0].id.replace("https://openalex.org/", "");
//       openalex.push(`host_organization.id:${pubId}`);
//     }
//   }
//   if (data.topicId) {
//     openalex.push(`topics.id:${data.topicId}`);
//   }
//   if (data.maxAPC == "0") {
//     openalex.push("apc_usd:null");
//   } else if (data.maxAPC !== "0") {
//     openalex.push(`apc_usd:<${data.maxAPC}`);
//   }
//   return openalex.join(",");
// }
