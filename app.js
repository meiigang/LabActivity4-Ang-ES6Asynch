const POSTS_URL = "https://jsonplaceholder.typicode.com/posts";
const requestTimeout = 8000;

const postsContainer = document.querySelector("#posts");
const statusMessage = document.querySelector("#status");
const refreshButton = document.querySelector("#refresh-button");

const setStatus = (message, isError = false) => {
  statusMessage.textContent = message;
  statusMessage.classList.toggle("error", isError);
};

const createPostCard = ({ title, body }) => {
  const article = document.createElement("article");
  const heading = document.createElement("h2");
  const content = document.createElement("p");

  heading.textContent = title;
  content.textContent = body;
  article.className = "post";
  article.append(heading, content);

  return article;
};

const fetchPosts = async () => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), requestTimeout);

  try {
    const response = await fetch(POSTS_URL, { signal: controller.signal });

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    return await response.json();
  } finally {
    clearTimeout(timeoutId);
  }
};

const renderPosts = (posts) => {
  const postCards = posts.map(createPostCard);
  postsContainer.replaceChildren(...postCards);
  setStatus(`${postCards.length} posts loaded.`);
};

const loadPosts = async () => {
  refreshButton.disabled = true;
  setStatus("Loading posts...");

  try {
    const posts = await fetchPosts();
    renderPosts(posts);
  } catch (error) {
    const message = error.name === "AbortError"
      ? "The request took too long. Please try again."
      : "Unable to load posts. Please try again.";

    postsContainer.replaceChildren();
    setStatus(message, true);
    console.error(error);
  } finally {
    refreshButton.disabled = false;
  }
};

refreshButton.addEventListener("click", loadPosts);
loadPosts();