async function getWikipediaSummary(title) {
  const response = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${title}`);
  const data = await response.json();
  return data.extract;
}

getWikipediaSummary("Kill_chain").then(summary => {
  document.body.insertAdjacentHTML('beforeend', `<p>${summary}</p>`);
});
