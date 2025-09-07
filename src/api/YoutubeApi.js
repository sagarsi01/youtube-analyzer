const API_KEY = process.env.REACT_APP_YOUTUBE_API_KEY;

export async function getVideoDetail(url) {
  try {
    const urlParams = new URLSearchParams(new URL(url).search);
    const videoId = urlParams.get("v");

    if (!videoId) {
      throw new Error("Invalid YouTube URL: no video ID found");
    }

    const apiUrl = `https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics&id=${videoId}&key=${API_KEY}`;

    const response = await fetch(apiUrl);
    if (!response.ok) {
      throw new Error("failed to fetch video details");
    }

    const data = await response.json();
    if (!data.items || data.items.length === 0) {
      return null;
    }

    const video = data.items[0];

    // ✅ transform to a simpler structure
    return {
      title: video.snippet.title,
      description: video.snippet.description,
      channelName: video.snippet.channelTitle,
      thumbnail: video.snippet.thumbnails.high.url,
      uploadDate: new Date(video.snippet.publishedAt).toLocaleDateString(),
      views: video.statistics.viewCount,
      likes: video.statistics.likeCount,
      comments: video.statistics.commentCount,
      tags: video.snippet.tags || [],
      engagementRate: (
        (parseInt(video.statistics.likeCount || 0) +
          parseInt(video.statistics.commentCount || 0)) /
        parseInt(video.statistics.viewCount || 1)
      ).toFixed(2),
    };
  } catch (error) {
    console.error("YouTube API Error:", error);
    return null;
  }
}
