export default function Footer() {
    return (
        <footer className="bg-gray-100 border-t border-gray-200 text-center py-4 text-sm text-gray-500 mt-auto">
            © {new Date().getFullYear()} <span className="font-medium text-indigo-600">TodoApp</span>. All rights reserved.
        </footer>
    )
}