import autImage from "@/assets/images/Art panel.png"
interface AuthImagePanelProps {
  src?: string;
  alt?: string;
  className?: string;
}

function AuthImagePanel({
  src = autImage,
  alt = "Cirvo branding and testimonial illustration",
  className = "",
}: AuthImagePanelProps) {
  return (
    <aside className={`auth-visual-panel ${className}`}>
      <img src={src} alt={alt} className="auth-visual-image" />
    </aside>
  );
}

export default AuthImagePanel;
