
export default function Footer() {
  return (
    <footer className="py-4 px-6 bg-white border-t">
      <div className="flex flex-col md:flex-row items-center justify-between">
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} GITEX Dashboard. All rights reserved.
        </p>
        <div className="mt-2 md:mt-0 flex space-x-6">
          <a href="#" className="text-gray-400 hover:text-gray-500">
            <span className="sr-only">Privacy Policy</span>
            Privacy
          </a>
          <a href="#" className="text-gray-400 hover:text-gray-500">
            <span className="sr-only">Terms</span>
            Terms
          </a>
          <a href="#" className="text-gray-400 hover:text-gray-500">
            <span className="sr-only">Contact</span>
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}