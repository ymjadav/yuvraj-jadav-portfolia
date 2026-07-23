import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FiGithub, FiStar, FiGitBranch, FiUsers } from "react-icons/fi";

export default function GitHubStats({ username }) {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchGitHubStats() {
      try {
        const res = await fetch(`https://api.github.com/users/${username}`);
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        
        // Also fetch repos to count stars
        const reposRes = await fetch(`https://api.github.com/users/${username}/repos?per_page=100`);
        const repos = reposRes.ok ? await reposRes.json() : [];
        const totalStars = Array.isArray(repos)
          ? repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0)
          : 0;

        setStats({
          publicRepos: data.public_repos || 0,
          followers: data.followers || 0,
          following: data.following || 0,
          totalStars,
          avatarUrl: data.avatar_url,
          bio: data.bio,
        });
      } catch (err) {
        console.error("GitHub API error:", err);
        setStats(null);
      } finally {
        setLoading(false);
      }
    }

    fetchGitHubStats();
  }, [username]);

  if (loading) {
    return (
      <div className="glass-card p-4 animate-pulse">
        <div className="h-4 bg-border rounded w-1/2 mb-2" />
        <div className="h-3 bg-border rounded w-3/4" />
      </div>
    );
  }

  if (!stats) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="glass-card p-5 transition-all duration-300"
    >
      <div className="flex items-center gap-3 mb-4">
        <FiGithub className="h-5 w-5 text-accent" />
        <h4 className="font-mono text-sm font-bold text-text">GitHub Activity</h4>
      </div>

      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        <div className="text-center p-2 sm:p-3 rounded-lg bg-bg border border-border">
          <FiGitBranch className="h-3.5 w-3.5 sm:h-4 sm:w-4 mx-auto text-accent mb-1" />
          <p className="font-heading text-lg sm:text-xl text-text">{stats.publicRepos}</p>
          <p className="font-mono text-[9px] sm:text-[10px] text-text-dim uppercase">Repos</p>
        </div>
        <div className="text-center p-2 sm:p-3 rounded-lg bg-bg border border-border">
          <FiStar className="h-3.5 w-3.5 sm:h-4 sm:w-4 mx-auto text-accent mb-1" />
          <p className="font-heading text-lg sm:text-xl text-text">{stats.totalStars}</p>
          <p className="font-mono text-[9px] sm:text-[10px] text-text-dim uppercase">Stars</p>
        </div>
        <div className="text-center p-2 sm:p-3 rounded-lg bg-bg border border-border">
          <FiUsers className="h-3.5 w-3.5 sm:h-4 sm:w-4 mx-auto text-accent mb-1" />
          <p className="font-heading text-lg sm:text-xl text-text">{stats.followers}</p>
          <p className="font-mono text-[9px] sm:text-[10px] text-text-dim uppercase">Followers</p>
        </div>
      </div>
    </motion.div>
  );
}
