function generateAuthorName(authors) {
  let apaAuthors = [];
  authors.forEach((a) => {
    let authorName = "";
    let nameArr = a.name.split(" ").filter((w) => w != "");
    if (a.role === "Individual") {
      if (nameArr.at(-1) && nameArr.length > 1) {
        authorName += nameArr.at(-1) + ", ";
      }
      if (nameArr[0]) {
        authorName += nameArr[0][0].toUpperCase() + ". ";
      }
      if (nameArr.length >= 3) {
        const middleNames = [];
        nameArr.slice(1, -1).forEach((name) => {
          middleNames.push(name[0].toUpperCase() + ".");
        });
        authorName += middleNames.join(" ");
      }
    } else {
      authorName += a.name.at(-1) === "." ? a.name : a.name + ".";
    }
    apaAuthors.push(authorName);
  });
  return apaAuthors;
}

export function make(authors) {
  let apaAuthors = generateAuthorName(authors);
  if (apaAuthors.length === 1) {
    return apaAuthors[0];
  }
  if (apaAuthors.length === 2) {
    return apaAuthors.join(", & ");
  } else if (apaAuthors.length >= 3 && apaAuthors.length <= 20) {
    let copyArr = [...apaAuthors];
    copyArr[copyArr.length - 1] = `& ${copyArr[copyArr.length - 1]}`;
    return copyArr.join(", ");
  } else if (apaAuthors.length >= 21) {
    let wantedAuthors = [...apaAuthors.slice(0, 19)];
    wantedAuthors[wantedAuthors.length - 1] =
      `... ${apaAuthors[apaAuthors.length - 1]}`;

    return wantedAuthors.join(", ");
  }
}

// export function generateAPA(citationInfo) {
//   let APA = "";
//   let authors = citationInfo.authors;
//   if (authors.length > 0) {
//     return make(authors);
//   }
//   // if (citationInfo.year) APA += ` (${citationInfo.year}). `;

//   // if (citationInfo.title) APA += `${citationInfo.title}. `;

//   // if (citationInfo.journalName) APA += `${citationInfo.journalName}, `;

//   // if (citationInfo.volume) APA += citationInfo.volume;
//   // if (citationInfo.issue) APA += `(${citationInfo.issue}), `;
//   // if (citationInfo.startPage) APA += `${citationInfo.startPage}–`;
//   // if (citationInfo.endPage) APA += `${citationInfo.endPage}. `;
//   // if (citationInfo.doi) APA += `${citationInfo.doi}`;
// }
//Lastname, A. A. (Year). Title of the article. Journal Name, Volume(Issue), StartPage–EndPage. https://doi.org/xxxxx
//Smith, J. A. (2023). Advances in machine learning for medical diagnosis. Journal of Medical Systems, 47(2), 115–128. https://doi.org/10.1000/jms.2023.001
//Lastname, A. A., & Lastname, B. B. (Year). Title of the article. Journal Name, Volume(Issue), StartPage–EndPage. https://doi.org/xxxxx
//Smith, J. A., & Brown, L. M. (2022). Deep learning approaches for image recognition. Computer Vision Journal, 15(4), 201–219. https://doi.org/10.1000/cvj.2022.015
//Lastname, A. A., Lastname, B. B., & Lastname, C. C. (Year). Title of the article. Journal Name, Volume(Issue), StartPage–EndPage. https://doi.org/xxxxx
//Smith, J. A., Brown, L. M., & Taylor, R. K. (2021). Neural networks in autonomous vehicles. AI Research Journal, 9(1), 33–52. https://doi.org/10.1000/airj.2021.009
//Lastname, A. A., Lastname, B. B., Lastname, C. C., Lastname, D. D., Lastname, E. E., Lastname, F. F., Lastname, G. G., Lastname, H. H., Lastname, I. I., Lastname, J. J., Lastname, K. K., Lastname, L. L., Lastname, M. M., Lastname, N. N., Lastname, O. O., Lastname, P. P., Lastname, Q. Q., Lastname, R. R., Lastname, S. S., ... Lastname, Z. Z. (Year). Title of the article. Journal Name, Volume(Issue), StartPage–EndPage. https://doi.org/xxxxx
//Smith, J. A., Brown, L. M., Taylor, R. K., Wilson, D. P., Anderson, T. R., Thomas, S. L., Jackson, P. Q., White, G. H., Harris, E. J., Martin, F. K., Thompson, R. L., Garcia, M. N., Martinez, J. O., Robinson, L. P., Clark, H. S., Rodriguez, A. T., Lewis, D. V., Lee, C. W., Walker, B. X., ... Young, Z. A. (2024). Large-scale neural models for scientific discovery. International Journal of AI Research, 18(3), 210–245. https://doi.org/10.1000/ijair.2024.018
//Lastname, A. A. (Year). Title of the article. Journal Name, Volume, StartPage–EndPage. https://doi.org/xxxxx
