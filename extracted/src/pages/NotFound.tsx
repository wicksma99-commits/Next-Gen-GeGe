import { useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <div className="text-6xl mb-4">😕</div>
      <h1 className="text-2xl font-extrabold text-heading mb-2">Page Not Found</h1>
      <p className="text-muted-foreground mb-6">পেজটি পাওয়া যায়নি</p>
      <button onClick={() => navigate("/")} className="gege-btn-primary">
        Go Home / হোমে যান
      </button>
    </div>
  );
}
