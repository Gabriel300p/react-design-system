import "./styles/global.css";

export function App() {
  return (
    <nav aria-label="Progress">
      <ol
        role="list"
        className="overflow-hidden flex flex-wrap space-x-5 items-center "
      >
        <li>
          <a href="#" className="flex items-center group">
            <span className="h-7 flex items-center mr-2">
              <span className="z-10 w-5 h-5 flex items-center justify-center bg-green-600 rounded-full group-hover:bg-green-800">
                <svg
                  className="w-5 h-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fill-rule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clip-rule="evenodd"
                  />
                </svg>
              </span>
            </span>
            <span className="text-xs font-semibold tracking-wide uppercase">
              Teste
            </span>
          </a>
        </li>

        <li>
          <a href="#" className="flex items-center group">
            <span className="h-7 flex items-center mr-2">
              <span className="z-10 w-5 h-5 flex items-center justify-center bg-red-600 rounded-full group-hover:bg-red-800">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </span>
            </span>
            <span className="text-xs font-semibold tracking-wide uppercase">
              Teste
            </span>
          </a>
        </li>
      </ol>
    </nav>
  );
}
