import HomeLayout from "@/components/HomeLayout";
import Footer from "@/components/Footer";
import CategoryBar from "../components/CategoryBar";
import PageWrapper from "@/components/PageWrapper";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import VideoCard from "../components/VideoCard";
import SkeletonCard from "@/components/SkeletonCard";
import {
  getPopularVideos,
  searchVideos,
} from "../lib/youtube";

type HomeProps = {
  searchParams: Promise<{
    q?: string;
  }>;
};

export default async function Home({
  searchParams,
}: HomeProps) {
  const { q } = await searchParams;

  const videos = q
    ? await searchVideos(q)
    : await getPopularVideos();

  const categories = [
    "All",
    "AI",
    "Programming",
    "Music",
    "Gaming",
    "Movies",
    "Sports",
    "News",
    "Education",
    "Technology",
    "Podcasts",
    "Live",
  ];

  return (
    <PageWrapper>

    <main>
       <HomeLayout>
  <div className="w-full px-2 md:px-6">

          {/* Categories */}
<CategoryBar />

          {/* Videos */}

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">

            {videos.map((video: any) => {
              const videoId =
                video.id.videoId ?? video.id;

              return (
                <VideoCard
                  key={videoId}
                  videoId={videoId}
                  title={video.snippet.title}
                  channel={video.snippet.channelTitle}
                  views={
                    video.statistics?.viewCount
                      ? `${Number(
                          video.statistics.viewCount
                        ).toLocaleString()} views`
                      : "YouTube"
                  }
                  thumbnail={
                    video.snippet.thumbnails.high.url
                  }
                />
              );
            })}

          </div>
      </div>
     </HomeLayout> 
    </main>
    <Footer />
    </PageWrapper>
  );
}