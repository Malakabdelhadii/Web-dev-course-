
const MOCK_SERVER_URL = "http://localhost:3000";

// Helper: keep compatibility with the frontend's name property
// The server has no id field, so use the post's array index as its id
const formatPost = (post, index) => ({
  ...post,
  id: index,
  name: post.title
});

// 1. GET all posts
export const getAllPosts = async () => {
  try {
    const response = await fetch(`${MOCK_SERVER_URL}/posts`);

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();

    return data.map((post, index) => formatPost(post, index));

  } catch (error) {
    console.error("Error fetching all posts:", error);
    return [];
  }
};


// 2. GET one post and its comments
export const getPostDetails = async (postId) => {
  try {
    const [postResponse, commentsResponse] = await Promise.all([
      fetch(`${MOCK_SERVER_URL}/posts/${postId}`),
      fetch(`${MOCK_SERVER_URL}/posts/${postId}/comments`)
    ]);

    if (!postResponse.ok) {
      throw new Error(`Failed to fetch post: ${postResponse.status}`);
    }

    if (!commentsResponse.ok) {
      throw new Error(`Failed to fetch comments: ${commentsResponse.status}`);
    }

    const postData = await postResponse.json();
    const commentsData = await commentsResponse.json();

    return {
      post: formatPost(postData, postId),
      comments: commentsData
    };

  } catch (error) {
    console.error(`Error fetching details for post ${postId}:`, error);

    return {
      post: null,
      comments: []
    };
  }
};


// 3. CREATE a new post
export const createNewPost = async (newPostData) => {
  try {
    const response = await fetch(`${MOCK_SERVER_URL}/posts`, {
      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        title: newPostData.title || newPostData.name,
        content: newPostData.content
      })
    });

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

  } catch (error) {
    console.error("Error creating new post:", error);
  }
};


// 4. CREATE a comment
export const createNewComment = async (postId, newCommentData) => {
  try {
    const response = await fetch(
      `${MOCK_SERVER_URL}/posts/${postId}/comments`,
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify(newCommentData)
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

  } catch (error) {
    console.error(`Error creating comment for post ${postId}:`, error);
  }
};


// 5. UPDATE a post
export const updatePost = async (postId, updatedPostData) => {
  try {
    const response = await fetch(`${MOCK_SERVER_URL}/posts/${postId}`, {
      method: "PUT",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        title: updatedPostData.title || updatedPostData.name,
        content: updatedPostData.content
      })
    });

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    return formatPost(await response.json(), postId);

  } catch (error) {
    console.error(`Error updating post ${postId}:`, error);
    return null;
  }
};


// 6. DELETE a post
export const deletePost = async (postId) => {
  try {
    const response = await fetch(`${MOCK_SERVER_URL}/posts/${postId}`, {
      method: "DELETE"
    });

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    return true;

  } catch (error) {
    console.error(`Error deleting post ${postId}:`, error);
    return false;
  }
};
