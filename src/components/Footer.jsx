export default function Footer() {
    return (
      <footer className="w-screen fixed bottom-0 left-0 bg-ink text-brand-soft py-3 text-center">
        <p className="text-sm">© {new Date().getFullYear()} HubMigrante. A helping hand, not legal advice.</p>
      </footer>
    );
  }
