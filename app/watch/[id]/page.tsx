import AIRecommendations from "@/components/AIRecommendations";
import HistoryTracker from "@/components/HistoryTracker";
import AINotes from "../../../components/AINotes";
import Flashcards from "../../../components/Flashcards";
import QuizGenerator from "../../../components/QuizGenerator";
import LikeButton from "../../../components/LikeButton";
import VideoNotes from "../../../components/VideoNotes";
import HistoryManager from "../../../components/HistoryManager";
import VideoCard from "../../../components/VideoCard";
import GenerateSummary from "../../../components/GenerateSummary";
import WatchLaterButton from "../../../components/WatchLaterButton";
import AIChat from "../../../components/AIChat";
import {
  getVideoDetails,
  getRelatedVideos,
} from "../../../lib/youtube";

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function WatchPage({ params }: PageProps) {
  const { id } = await params;

  const video = await getVideoDetails(id);
  const relatedVideos = await getRelatedVideos(id);

 return (
  <main className="min-h-screen bg-black text-white p-4 lg:p-6">
    <div className="flex flex-col lg:flex-row gap-8">

      {/* LEFT SIDE */}
      <div className="flex-1">

        <iframe
          className="w-full aspect-video rounded-xl"
          src={`https://www.youtube.com/embed/${id}`}
          title={video.snippet.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />

        <h1 className="text-2xl lg:text-3xl font-bold mt-5">
          {video.snippet.title}
        </h1>

        <p className="text-gray-400 mt-2">
          {video.snippet.channelTitle}
        </p>

        <div className="flex flex-wrap gap-3 mt-5">
          <WatchLaterButton
            id={id}
            title={video.snippet.title}
            thumbnail={video.snippet.thumbnails.high.url}
            channel={video.snippet.channelTitle}
          />

          <LikeButton
            id={id}
            title={video.snippet.title}
            thumbnail={video.snippet.thumbnails.high.url}
            channel={video.snippet.channelTitle}
          />

          <HistoryManager
            id={id}
            title={video.snippet.title}
            thumbnail={video.snippet.thumbnails.high.url}
            channel={video.snippet.channelTitle}
          />
        </div>

        <GenerateSummary
          title={video.snippet.title}
          description={video.snippet.description}
        />

        <AIChat
          title={video.snippet.title}
          description={video.snippet.description}
        />

        <AIRecommendations
          title={video.snippet.title}
          description={video.snippet.description}
        />

        <QuizGenerator
          title={video.snippet.title}
          description={video.snippet.description}
        />

        <Flashcards
          title={video.snippet.title}
          description={video.snippet.description}
        />

        <AINotes
          videoId={id}
          title={video.snippet.title}
        />

        <HistoryTracker
          id={video.id}
          title={video.snippet.title}
          thumbnail={video.snippet.thumbnails.high.url}
          channel={video.snippet.channelTitle}
        />

      </div>

      {/* RIGHT SIDE */}
      <aside className="w-full lg:w-[360px]">

        <h2 className="text-2xl font-bold mb-4">
          Related Videos
        </h2>

        <div className="space-y-4">
          {relatedVideos.map((item: any) => (
            <VideoCard
              key={item.id.videoId}
              videoId={item.id.videoId}
              title={item.snippet.title}
              channel={item.snippet.channelTitle}
              views="YouTube"
              thumbnail={item.snippet.thumbnails.high.url}
            />
          ))}
        </div>

      </aside>

    </div>
  </main>
);
}