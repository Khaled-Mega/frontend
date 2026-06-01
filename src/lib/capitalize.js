export default function capitalize(sentence) {
  const words = sentence.split(" ");
  const a = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let capitalizedWords = [];
  words.forEach((word) => {
    if (a.includes(word[0]))
      capitalizedWords.push(word[0].toUpperCase() + word.slice(1));
    else capitalizedWords.push(word);
  });
  return capitalizedWords.join(" ");
}
