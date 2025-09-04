import { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

export default function ChatFAB() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const goToDemo = () => {
    setIsModalOpen(false);
    const demoSection = document.getElementById('demo');
    if (demoSection) {
      demoSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Floating Action Button */}
      <button
        onClick={() => setIsModalOpen(true)}
        className="fixed bottom-6 right-6 z-40 bg-primary text-primary-foreground p-4 rounded-full shadow-floating hover:scale-110 transition-all duration-300 focus-ring"
        aria-label="Open chat"
      >
        <MessageCircle className="h-6 w-6" />
      </button>

      {/* Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center font-outfit">Chat Coming Soon</DialogTitle>
          </DialogHeader>
          <div className="text-center py-6">
            <MessageCircle className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
            <p className="text-foreground mb-6">
              Our AI chat assistant is coming soon! In the meantime, book a demo to see how BE.AI can help your business.
            </p>
            <Button onClick={goToDemo} className="w-full">
              Book a Demo Instead
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}