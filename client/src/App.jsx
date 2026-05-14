import { useEffect, useState } from "react";
import "./App.css";

const API_URL = import.meta.env.VITE_API_URL;

function App() {
  const [user, setUser] = useState(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);

  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedSubCategory, setSelectedSubCategory] = useState("");
  const [prompt, setPrompt] = useState("");

  const [lesson, setLesson] = useState("");
  const [history, setHistory] = useState([]);
  const [adminPrompts, setAdminPrompts] = useState([]);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchCategories();
    fetchAdminPrompts();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await fetch(`${API_URL}/categories`);
      const data = await response.json();
      setCategories(data);
    } catch (error) {
      setMessage("Failed to load categories");
    }
  };

  const fetchSubCategories = async (categoryId) => {
    try {
      const response = await fetch(`${API_URL}/categories/${categoryId}/subcategories`);
      const data = await response.json();
      setSubCategories(data);
    } catch (error) {
      setMessage("Failed to load sub-categories");
    }
  };

  const fetchUserHistory = async (userId) => {
    try {
      const response = await fetch(`${API_URL}/prompts/user/${userId}`);
      const data = await response.json();
      setHistory(data);
    } catch (error) {
      setMessage("Failed to load learning history");
    }
  };

  const fetchAdminPrompts = async () => {
    try {
      const response = await fetch(`${API_URL}/prompts`);
      const data = await response.json();
      setAdminPrompts(data);
    } catch (error) {
      setMessage("Failed to load admin data");
    }
  };

  const handleCreateUser = async (event) => {
    event.preventDefault();

    if (!name || !phone) {
      setMessage("Please enter name and phone");
      return;
    }

    try {
      const response = await fetch(`${API_URL}/users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, phone }),
      });

      const data = await response.json();
      setUser(data);
      setMessage("User created successfully");
      fetchUserHistory(data._id);
    } catch (error) {
      setMessage("Failed to create user");
    }
  };

  const handleCategoryChange = (event) => {
    const categoryId = event.target.value;

    setSelectedCategory(categoryId);
    setSelectedSubCategory("");
    setSubCategories([]);

    if (categoryId) {
      fetchSubCategories(categoryId);
    }
  };

  const handleSubmitPrompt = async (event) => {
    event.preventDefault();

    if (!user) {
      setMessage("Please create a user first");
      return;
    }

    if (!selectedCategory || !selectedSubCategory || !prompt) {
      setMessage("Please select category, sub-category and write a question");
      return;
    }

    setLoading(true);
    setLesson("");
    setMessage("");

    try {
      const response = await fetch(`${API_URL}/prompts`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user_id: user._id,
          category_id: selectedCategory,
          sub_category_id: selectedSubCategory,
          prompt,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Failed to generate lesson");
        return;
      }

      setLesson(data.response);
      setPrompt("");
      fetchUserHistory(user._id);
      fetchAdminPrompts();
    } catch (error) {
      setMessage("Failed to connect to server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="hero">
        <p className="tag">AI Learning Platform</p>
        <h1>Personal AI Tutor</h1>
        <p>
          A mini learning platform where users choose a topic, ask a question,
          receive an AI-generated lesson, and view their learning history.
        </p>
      </header>

      {message && <div className="message">{message}</div>}

      <main className="grid">
        <section className="card">
          <h2>1. Create learner</h2>

          <form onSubmit={handleCreateUser}>
            <label>Name</label>
            <input
              type="text"
              placeholder="Enter learner name"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />

            <label>Phone</label>
            <input
              type="text"
              placeholder="Enter phone number"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
            />

            <button type="submit">Create user</button>
          </form>

          {user && (
            <div className="success-box">
              Active learner: <strong>{user.name}</strong>
            </div>
          )}
        </section>

        <section className="card">
          <h2>2. Ask the AI tutor</h2>

          <form onSubmit={handleSubmitPrompt}>
            <label>Category</label>
            <select value={selectedCategory} onChange={handleCategoryChange}>
              <option value="">Select category</option>
              {categories.map((category) => (
                <option key={category._id} value={category._id}>
                  {category.name}
                </option>
              ))}
            </select>

            <label>Sub-category</label>
            <select
              value={selectedSubCategory}
              onChange={(event) => setSelectedSubCategory(event.target.value)}
            >
              <option value="">Select sub-category</option>
              {subCategories.map((subCategory) => (
                <option key={subCategory._id} value={subCategory._id}>
                  {subCategory.name}
                </option>
              ))}
            </select>

            <label>Your question</label>
            <textarea
              placeholder="Example: Explain black holes in a simple way"
              value={prompt}
              onChange={(event) => setPrompt(event.target.value)}
            />

            <button type="submit" disabled={loading}>
              {loading ? "Generating lesson..." : "Generate lesson"}
            </button>
          </form>
        </section>

        <section className="card wide">
          <h2>AI Lesson</h2>
          {lesson ? (
            <pre className="lesson">{lesson}</pre>
          ) : (
            <p className="empty">The generated lesson will appear here.</p>
          )}
        </section>

        <section className="card">
          <h2>My Learning History</h2>

          {history.length === 0 ? (
            <p className="empty">No learning history yet.</p>
          ) : (
            <div className="list">
              {history.map((item) => (
                <div className="list-item" key={item._id}>
                  <strong>{item.prompt}</strong>
                  <span>
                    {item.category_id?.name} / {item.sub_category_id?.name}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="card">
          <h2>Admin Dashboard</h2>

          {adminPrompts.length === 0 ? (
            <p className="empty">No prompts in the system yet.</p>
          ) : (
            <div className="list">
              {adminPrompts.map((item) => (
                <div className="list-item" key={item._id}>
                  <strong>{item.user_id?.name}</strong>
                  <span>{item.prompt}</span>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;