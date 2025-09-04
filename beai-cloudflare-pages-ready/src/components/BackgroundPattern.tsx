interface BackgroundPatternProps {
  variant?: 'grid-dots' | 'triangles' | 'hexagons';
  disabled?: boolean;
}

const BackgroundPattern = ({ 
  variant = 'grid-dots', 
  disabled = false 
}: BackgroundPatternProps) => {
  if (disabled) return null;
  
  return (
    <div 
      className={`fixed inset-0 pointer-events-none z-0 bg-geo bg-geo-${variant}`}
      aria-hidden="true"
    />
  );
};

export default BackgroundPattern;