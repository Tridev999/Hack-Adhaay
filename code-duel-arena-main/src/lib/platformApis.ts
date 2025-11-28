/**
 * Platform API utilities for fetching user statistics
 */

export interface LeetCodeStats {
  totalSolved: number;
  totalQuestions: number;
  easySolved: number;
  totalEasy: number;
  mediumSolved: number;
  totalMedium: number;
  hardSolved: number;
  totalHard: number;
  acceptanceRate: number;
  ranking: number;
  contributionPoints: number;
  reputation: number;
}

export interface GFGStats {
  problemsSolved: number;
  codingScore: number;
  monthlyScore: number;
}

export interface CodeChefStats {
  rating: number;
  problemsSolved: number;
  globalRank: number;
  countryRank: number;
}

/**
 * Fetch LeetCode user statistics
 */
export async function fetchLeetCodeStats(username: string): Promise<{ problemsSolved: number; rating: number }> {
  try {
    // Try primary API endpoint
    let response = await fetch(`https://leetcode-stats-api.herokuapp.com/${username}`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      },
    });
    
    // If primary fails, try alternative endpoint
    if (!response.ok) {
      response = await fetch(`https://leetcode-stats.tashif.codes/${username}`, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
        },
      });
    }
    
    if (!response.ok) {
      throw new Error(`Failed to fetch LeetCode stats: ${response.statusText}`);
    }

    const data = await response.json();
    
    if (data.status === "error" || (!data.totalSolved && data.totalSolved !== 0)) {
      throw new Error(data.message || "User not found or invalid username");
    }

    return {
      problemsSolved: data.totalSolved || 0,
      rating: data.ranking || 0, // LeetCode doesn't have a direct rating, using ranking as proxy
    };
  } catch (error: any) {
    console.error("Error fetching LeetCode stats:", error);
    throw new Error(`Failed to fetch LeetCode stats: ${error.message}`);
  }
}

/**
 * Fetch GeeksforGeeks user statistics
 */
export async function fetchGFGStats(username: string): Promise<{ problemsSolved: number; rating: number }> {
  try {
    // Try GFG Stats API first (if available)
    let response = await fetch(`https://gfg-api.cyclic.app/${username}`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      },
    });

    // If API fails, fallback to scraping via CORS proxy
    if (!response.ok) {
      const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(
        `https://auth.geeksforgeeks.org/user/${username}/practice/`
      )}`;

      response = await fetch(proxyUrl, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
        },
      });
      
      if (!response.ok) {
        throw new Error(`Failed to fetch GFG stats: ${response.statusText}`);
      }

      const data = await response.json();
      
      if (!data.contents) {
        throw new Error("No data received from GFG");
      }

      const html = data.contents;

      // Parse HTML to extract stats
      let problemsSolved = 0;
      const problemsPatterns = [
        /Problems Solved[\s\S]*?(\d+)/i,
        /problems solved[\s\S]*?(\d+)/i,
        /total.*?problems[\s\S]*?(\d+)/i,
      ];
      
      for (const pattern of problemsPatterns) {
        const match = html.match(pattern);
        if (match) {
          problemsSolved = parseInt(match[1]);
          break;
        }
      }

      let rating = 0;
      const ratingPatterns = [
        /Coding Score[\s\S]*?(\d+)/i,
        /coding score[\s\S]*?(\d+)/i,
      ];
      
      for (const pattern of ratingPatterns) {
        const match = html.match(pattern);
        if (match) {
          rating = parseInt(match[1]);
          break;
        }
      }

      return { problemsSolved, rating };
    }

    // If API worked, parse JSON response
    const data = await response.json();
    
    return {
      problemsSolved: data.totalProblemsSolved || data.total_problems_solved || 0,
      rating: data.codingScore || data.coding_score || 0,
    };
  } catch (error: any) {
    console.error("Error fetching GFG stats:", error);
    throw new Error(`Failed to fetch GFG stats: ${error.message}`);
  }
}

/**
 * Fetch CodeChef user statistics
 */
export async function fetchCodeChefStats(username: string): Promise<{ problemsSolved: number; rating: number; globalRank: number; countryRank: number }> {
  try {
    // Try CodeChef User Data API first
    const apiUrl = `https://api-base-sahil.herokuapp.com/codechef?username=${username}`;
    let response = await fetch(apiUrl, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      },
    });

    // If API works, parse JSON response
    if (response.ok) {
      const data = await response.json();
      
      return {
        rating: data.rating || data.currentRating || 0,
        problemsSolved: data.problemsSolved || data.totalProblemsSolved || 0,
        globalRank: data.globalRank || data.global_rank || data.rank || 0,
        countryRank: data.countryRank || data.country_rank || 0,
      };
    }

    // Fallback to scraping via CORS proxy
    const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(
      `https://www.codechef.com/users/${username}`
    )}`;

    response = await fetch(proxyUrl, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      },
    });
    
    if (!response.ok) {
      throw new Error(`Failed to fetch CodeChef stats: ${response.statusText}`);
    }

    const data = await response.json();
    
    if (!data.contents) {
      throw new Error("No data received from CodeChef");
    }

    const html = data.contents;

    // Extract rating from HTML
    let rating = 0;
    const ratingPatterns = [
      /"rating":\s*(\d+)/i,
      /rating[^>]*>[\s\S]*?(\d+)/i,
      /<div[^>]*rating[^>]*>[\s\S]*?(\d+)/i,
    ];
    
    for (const pattern of ratingPatterns) {
      const match = html.match(pattern);
      if (match) {
        rating = parseInt(match[1]);
        break;
      }
    }

    // Extract problems solved
    let problemsSolved = 0;
    const problemsPatterns = [
      /Problems Solved[\s\S]*?(\d+)/i,
      /fully solved[\s\S]*?(\d+)/i,
      /problems[\s\S]*?solved[\s\S]*?(\d+)/i,
    ];
    
    for (const pattern of problemsPatterns) {
      const match = html.match(pattern);
      if (match) {
        problemsSolved = parseInt(match[1]);
        break;
      }
    }

    // Extract global rank
    let globalRank = 0;
    const globalRankPatterns = [
      /"global_rank":\s*(\d+)/i,
      /global[^>]*rank[^>]*>[\s\S]*?(\d+)/i,
      /rank[^>]*global[^>]*>[\s\S]*?(\d+)/i,
      /<div[^>]*rank[^>]*>[\s\S]*?(\d+)/i,
    ];
    
    for (const pattern of globalRankPatterns) {
      const match = html.match(pattern);
      if (match) {
        globalRank = parseInt(match[1].replace(/,/g, ''));
        break;
      }
    }

    // Extract country rank
    let countryRank = 0;
    const countryRankPatterns = [
      /"country_rank":\s*(\d+)/i,
      /country[^>]*rank[^>]*>[\s\S]*?(\d+)/i,
      /rank[^>]*country[^>]*>[\s\S]*?(\d+)/i,
    ];
    
    for (const pattern of countryRankPatterns) {
      const match = html.match(pattern);
      if (match) {
        countryRank = parseInt(match[1].replace(/,/g, ''));
        break;
      }
    }

    return {
      problemsSolved,
      rating,
      globalRank,
      countryRank,
    };
  } catch (error: any) {
    console.error("Error fetching CodeChef stats:", error);
    throw new Error(`Failed to fetch CodeChef stats: ${error.message}`);
  }
}

/**
 * Fetch all platform stats for a user
 */
export async function fetchAllPlatformStats(
  leetcodeUsername: string | null,
  gfgUsername: string | null,
  codechefUsername: string | null
): Promise<{
  leetcode?: { problemsSolved: number; rating: number };
  gfg?: { problemsSolved: number; rating: number };
  codechef?: { problemsSolved: number; rating: number; globalRank: number; countryRank: number };
}> {
  const results: {
    leetcode?: { problemsSolved: number; rating: number };
    gfg?: { problemsSolved: number; rating: number };
    codechef?: { problemsSolved: number; rating: number; globalRank: number; countryRank: number };
  } = {};

  // Fetch LeetCode stats
  if (leetcodeUsername) {
    try {
      results.leetcode = await fetchLeetCodeStats(leetcodeUsername);
    } catch (error) {
      console.error("Failed to fetch LeetCode stats:", error);
    }
  }

  // Fetch GFG stats
  if (gfgUsername) {
    try {
      results.gfg = await fetchGFGStats(gfgUsername);
    } catch (error) {
      console.error("Failed to fetch GFG stats:", error);
    }
  }

  // Fetch CodeChef stats
  if (codechefUsername) {
    try {
      results.codechef = await fetchCodeChefStats(codechefUsername);
    } catch (error) {
      console.error("Failed to fetch CodeChef stats:", error);
    }
  }

  return results;
}

