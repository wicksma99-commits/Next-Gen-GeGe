import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import TopBar from "@/components/layout/TopBar";
import CreatePostModal from "@/components/features/CreatePostModal";
import { MOCK_CIRCLES } from "@/constants/mockData";

export default function CreatePostPage() {
  const navigate = useNavigate();
  const defaultCircle = useMemo(
    () => MOCK_CIRCLES.find((circle) => circle.isJoined) ?? MOCK_CIRCLES[0],
    []
  );

  if (!defaultCircle) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <TopBar title="Create Post / পোস্ট তৈরি" showSearch={false} />
      <CreatePostModal
        circleName={defaultCircle.name}
        onClose={() => navigate(-1)}
        onPost={() => navigate("/")}
      />
    </div>
  );
}
