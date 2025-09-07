import React from "react";
import { Eye, ThumbsUp, MessageCircle, UploadCloud } from "lucide-react";

export default function ExtendedSection({ videoData }) {
  const viewsIcon = (
    <Eye style={{ height: "1.5rem", width: "1.5rem", color: "#818CF8" }} />
  );
  const likesIcon = (
    <ThumbsUp style={{ height: "1.5rem", width: "1.5rem", color: "#F472B6" }} />
  );
  const commentsIcon = (
    <MessageCircle
      style={{ height: "1.5rem", width: "1.5rem", color: "#4ADE80" }}
    />
  );
  const uploadIcon = (
    <UploadCloud
      style={{ height: "1.5rem", width: "1.5rem", color: "#9CA3AF" }}
    />
  );
  const StatCard = ({ icon, label, value }) => (
    <div
      style={{
        padding: "1rem",
        backgroundColor: "#1F2937",
        borderRadius: "0.5rem",
        boxShadow:
          "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
      }}
    >
      <div style={{ color: "#818CF8", marginBottom: "0.5rem" }}>{icon}</div>
      <p style={{ color: "#9CA3AF", fontSize: "1rem" }}>{label}</p>
      <p style={{ fontSize: "1.5rem", fontWeight: "bold", color: "white" }}>
        {value}
      </p>
    </div>
  );
  return (
    <div
      style={{
        backgroundColor: "#1F2937",
        padding: "1.5rem",
        borderRadius: "0.75rem",
        boxShadow: "inset 0 2px 4px 0 rgba(0,0,0,0.06)",
        border: "1px solid #374151",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "1.5rem",
          marginBottom: "1.5rem",
        }}
      >
        <img
          src={videoData.thumbnail}
          alt="Video Thumbnail"
          style={{
            width: "100%",
            height: "auto",
            borderRadius: "0.5rem",
            boxShadow:
              "0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)",
            border: "2px solid #4B5563",
          }}
        />
        <div style={{ flex: "1" }}>
          <h2
            style={{
              fontSize: "1.5rem",
              fontWeight: "bold",
              color: "white",
              marginBottom: "0.5rem",
            }}
          >
            {videoData.title}
          </h2>
          <p
            style={{
              color: "#9CA3AF",
              fontSize: "0.875rem",
              marginBottom: "0.25rem",
            }}
          >
            {videoData.channelName}
          </p>
          <p
            style={{
              color: "#6B7280",
              fontSize: "0.75rem",
              display: "flex",
              alignItems: "center",
              gap: "0.25rem",
            }}
          >
            {uploadIcon}
            Uploaded: {videoData.uploadDate}
          </p>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "1rem",
          textAlign: "center",
        }}
      >
        <StatCard
          icon={viewsIcon}
          label="Total Views"
          value={videoData.views}
          color="#818CF8"
        />
        <StatCard
          icon={likesIcon}
          label="Total Likes"
          value={videoData.likes}
          color="#F472B6"
        />
        <StatCard
          icon={commentsIcon}
          label="Total Comments"
          value={videoData.comments}
          color="#4ADE80"
        />
        <StatCard
          icon={viewsIcon}
          label="Engagement Rate"
          value={videoData.engagementRate}
          color="#FACC15"
        />
      </div>

      <div
        style={{
          marginTop: "1.5rem",
          padding: "1rem",
          backgroundColor: "#374151",
          borderRadius: "0.5rem",
          boxShadow: "inset 0 2px 4px 0 rgba(0,0,0,0.06)",
        }}
      >
        <h3
          style={{
            fontSize: "1.125rem",
            fontWeight: "600",
            color: "white",
            marginBottom: "0.5rem",
          }}
        >
          Description
        </h3>
        <p
          style={{ color: "#D1D5DB", fontSize: "0.875rem", lineHeight: "1.5" }}
        >
          {videoData.description}
        </p>
      </div>

      <div
        style={{
          marginTop: "1rem",
          padding: "1rem",
          backgroundColor: "#374151",
          borderRadius: "0.5rem",
          boxShadow: "inset 0 2px 4px 0 rgba(0,0,0,0.06)",
        }}
      >
        <h3
          style={{
            fontSize: "1.125rem",
            fontWeight: "600",
            color: "white",
            marginBottom: "0.5rem",
          }}
        >
          Tags
        </h3>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
          {videoData.tags.map((tag, index) => (
            <span
              key={index}
              style={{
                backgroundColor: "#4F46E5",
                color: "white",
                padding: "0.25rem 0.75rem",
                borderRadius: "9999px",
                fontSize: "0.75rem",
                fontWeight: "500",
              }}
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
