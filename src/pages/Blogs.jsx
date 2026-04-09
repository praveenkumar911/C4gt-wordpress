import React, { useState } from 'react';
import './Blogs.css';

// --- DATA ARRAY ---
const allBlogs = [
  {
    id: 1,
    date: "13 Mar",
    category: "DMP 2023",
    title: "C4GT 2023: WarpSQL",
    link: "https://codeforgoodtech.in/c4gt-2023-warpsql/",
    image: "https://codeforgoodtech.in/wp-content/uploads/2024/03/4-1-1170x725.png",
    likes: 187
  },
  {
    id: 2,
    date: "13 Mar",
    category: "DMP 2023",
    title: "My Experience Contributing to AI-Tools",
    link: "https://codeforgoodtech.in/my-experience-contributing-to-ai-tools/",
    image: "https://codeforgoodtech.in/wp-content/uploads/2024/03/4-1-1170x725.png",
    likes: 205
  },
  {
    id: 3,
    date: "13 Mar",
    category: "DMP 2023",
    title: "My Experience Of Sprint And Working With Glific Teams",
    link: "https://codeforgoodtech.in/my-experience-of-sprint-and-working-with-glific-teams/",
    image: "https://codeforgoodtech.in/wp-content/uploads/2024/03/4-1-1170x725.png",
    likes: 187
  },
  {
    id: 4,
    date: "13 Mar",
    category: "DMP 2023",
    title: "Glific Mobile Application Udaipur Sprint",
    link: "https://codeforgoodtech.in/glific-mobile-application-udaipur-sprint/",
    image: "https://codeforgoodtech.in/wp-content/uploads/2024/03/19-1170x725.webp",
    likes: 172
  },
  {
    id: 5,
    date: "13 Mar",
    category: "DMP 2023",
    title: "Exploring New Horizons My Journey With Glific And C4GT",
    link: "https://codeforgoodtech.in/exploring-new-horizons-my-journey-with-glific-and-c4gt/",
    image: "https://codeforgoodtech.in/wp-content/uploads/2024/03/4-1-1170x725.png",
    likes: 184
  },
  {
    id: 6,
    date: "13 Mar",
    category: "DMP 2023",
    title: "But If You Try Sometimes",
    link: "https://codeforgoodtech.in/but-if-you-try-sometimes/",
    image: "https://codeforgoodtech.in/wp-content/uploads/2024/03/14-2-1170x725.png",
    likes: 167
  },
  {
    id: 7,
    date: "13 Mar",
    category: "DMP 2023",
    title: "TurboRepo: The advent of monorepo 🧙‍♀️",
    link: "https://codeforgoodtech.in/turborepo-the-advent-of-monorepo-%f0%9f%aa%84/",
    image: "https://codeforgoodtech.in/wp-content/uploads/2024/03/13-2-1170x725.png",
    likes: 190
  },
  {
    id: 8,
    date: "13 Mar",
    category: "DMP 2023",
    title: "C4GT Halfway Checkpoint: Celebrating Progress and Growth",
    link: "https://codeforgoodtech.in/c4gt-halfway-checkpoint-celebrating-progress-and-growth/",
    image: "https://codeforgoodtech.in/wp-content/uploads/2024/03/4-1-1170x725.png",
    likes: 161
  },
  {
    id: 9,
    date: "13 Mar",
    category: "DMP 2023",
    title: "0 to 11k Lines of Code: My Journey with C4gt",
    link: "https://codeforgoodtech.in/0-to-11k-lines-of-code-my-journey-with-c4gt/",
    image: "https://codeforgoodtech.in/wp-content/uploads/2024/03/12-2-1170x725.png",
    likes: 152
  },
  {
    id: 10,
    date: "13 Mar",
    category: "DMP 2023",
    title: "From Project Selection to Building an Airbyte Connector",
    link: "https://codeforgoodtech.in/from-project-selection-to-building-an-airbyte-connector-my-ongoing-journey-with-c4gt-2023/",
    image: "https://codeforgoodtech.in/wp-content/uploads/2024/03/11-2-1170x725.png",
    likes: 138
  },
  {
    id: 11,
    date: "13 Mar",
    category: "DMP 2023",
    title: "My Journey as a Beckn Protocol Contributor",
    link: "https://codeforgoodtech.in/my-journey-as-a-beckn-protocol-contributor/",
    image: "https://codeforgoodtech.in/wp-content/uploads/2024/03/10-2-1170x725.png",
    likes: 149
  },
  {
    id: 12,
    date: "13 Mar",
    category: "DMP 2023",
    title: "Unlocking Opportunities: My New Journey as a C4GT Contributor",
    link: "https://codeforgoodtech.in/unlocking-opportunities-my-new-journey-as-a-c4gt-contributor/",
    image: "https://codeforgoodtech.in/wp-content/uploads/2024/03/2-1-1170x725.png",
    likes: 140
  }
];

const Blogs = () => {
  const [visiblePosts, setVisiblePosts] = useState(6);

  const handleLoadMore = () => {
    setVisiblePosts((prev) => prev + 3);
  };

  return (
    <main className="blogs-page">
      {/* HEADER BANNER */}
      <section className="blogs-banner">
        <div className="blogs-container">
          <h1 className="banner-title">Blogs</h1>
          <div className="breadcrumbs">
            <a href="https://codeforgoodtech.in/">Home</a>
            <span className="divider">/</span>
            <span className="current">Blogs</span>
          </div>
        </div>
      </section>

      {/* BLOG GRID SECTION */}
      <section className="blogs-grid-section blogs-container">
        <div className="blog-grid">
          {allBlogs.slice(0, visiblePosts).map((blog) => (
            <div className="blog-card" key={blog.id}>
              
              <div className="blog-media">
                <a href={blog.link} target="_blank" rel="noreferrer">
                  <img src={blog.image} alt={blog.title} />
                  <div className="post-date">
                    <span className="day">{blog.date.split(' ')[0]}</span>
                    <span className="month">{blog.date.split(' ')[1]}</span>
                  </div>
                </a>
              </div>
              
              <div className="blog-content">
                <div className="post-meta">
                  <span className="post-category">{blog.category}</span>
                  <div className="post-stats">
                    <span className="post-likes">
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                      </svg>
                      {blog.likes}
                    </span>
                    <span className="post-share">
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                        <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92z"/>
                      </svg>
                    </span>
                  </div>
                </div>
                <h3 className="blog-title">
                  <a href={blog.link} target="_blank" rel="noreferrer">
                    {blog.title}
                  </a>
                </h3>
              </div>

            </div>
          ))}
        </div>

        {/* LOAD MORE BUTTON */}
        {visiblePosts < allBlogs.length && (
          <div className="load-more-wrapper">
            <button className="btn-load-more" onClick={handleLoadMore}>
              Load More
            </button>
          </div>
        )}
      </section>

    </main>
  );
};

export default Blogs;