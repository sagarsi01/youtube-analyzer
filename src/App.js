import logo from "./logo.svg";
import "./App.css";
import { useState } from "react";
import ExtendedSection from "./ExtendedSection";
import { getVideoDetail } from "./api/YoutubeApi";

// import ExtendedSection from "./ExtendedSection";

function App() {
  const [Analyse, setAnalyse] = useState(false);
  const [url, SetUrl] = useState("");
  // const[VideoId,getVideoId] = useState("");
  console.log(Analyse);
  //hook is used here

  const [videoData, setVideoData] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault(); // prevent page refresh
    setAnalyse(!Analyse);
    const data = await getVideoDetail(url);
    setVideoData(data);
  };

  return (
    <div
      className="body"
      style={{
        width: "100%",
        minHeight: "100vh",
        backgroundColor: "#111827",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        className="container"
        style={{
          width: "900px",
          minHeight: "400px",
          backgroundColor: "#1F2937",
          borderRadius: " 20px",
          marginTop: " 3rem",
          marginBottom: "3rem",
          border: "1px solid #374151",
          transition: "min-height 0.3s ease-in-out",
        }}
      >
        <div
          className="heading"
          style={{ textAlign: "center", marginTop: "80px" }}
        >
          <h1
            style={{
              fontWeight: "bold",
              color: "#818CF8",
              fontFamily: "sans-serif",
            }}
          >
            Youtube Analyzer
          </h1>
        </div>
        <div
          className="sub-heading"
          style={{ textAlign: "center", marginBottom: "2rem" }}
        >
          <p style={{ color: "#9CA3AF" }}>
            Instantly get detailed statistics and insights for any YouTube video
          </p>
        </div>
        <div className="inputandbutton" style={{ textAlign: "center" }}>
          <form
            style={{
              display: "flex",
              flexDirection: "column",
              marginBottom: "0.5rem",
              textAlign: "center",
            }}
            //submiting the form
            onSubmit={handleSubmit}
          >
            <div className="input" style={{ textAlign: "center" }}>
              <input
                // {/*  here is input tag */}
                type="text"
                placeholder="Enter YouTube URL"
                //here is the code for url
                value={url}
                onChange={(e) => SetUrl(e.target.value)}
                style={{
                  width: "800px",
                  height: "20px",
                  padding: "0.75rem",
                  marginBottom: "1rem",
                  borderRadius: "0.5rem",
                  backgroundColor: "rgb(55, 65, 81)",
                  color: "white",
                  border: "1px solid",
                  outline: "none",
                }}
              ></input>
            </div>
            <div
              className="button"
              style={{
                width: "830px",
                marginLeft: "2.2rem",
                textAlign: "center",
                // marginBottom: "10rem",
              }}
            >
              <button
                type="submit"
                style={{
                  width: "100%",
                  padding: "0.75rem",
                  borderRadius: "0.5rem",
                  backgroundColor: "rgb(79,70,229)",
                  fontWeight: "600",
                  color: "white",
                  border: "none",
                  cursor: "pointer",
                  opacity: "1",
                }}
                // onClick={(e) => {
                //   e.preventDefault();
                //   // this is because the <form> and the butto type submit have a default feature that after the click it refresh the website
                //   setAnalyse(!Analyse);
                // }}
                // we have to comment this out because the onclick has e.preventDefault() function which stop the default behaviour of onsubmit()
              >
                {Analyse ? "Analysing..." : "Analyse"}
                {/* if true then analysing and if false then analyse */}
              </button>
              {/* {Analyse && <ExtendedSection />} */}
              {Analyse && videoData && (
                <ExtendedSection videoData={videoData} />
              )}
              {/* here if the condition Analyse is true then a component is called (extendedsection) */}
            </div>
          </form>
          {/* {Analyse && videoData && <ExtendedSection videoData={videoData} />} */}
        </div>
      </div>
    </div>
  );
}

export default App;
