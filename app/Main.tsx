export default function Home({ posts }) {
  return (
    <div className="relative min-h-svh w-screen overflow-hidden">
      <button className="absolute bottom-5 left-1/2 z-10 -translate-x-1/2 transform cursor-pointer dark:text-white">
        <div className="hover:bg-accent flex cursor-pointer items-center justify-center rounded-md p-2 transition-colors duration-200">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="size-4 text-white"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19.5 13.5 12 21m0 0-7.5-7.5M12 21V3"
            />
          </svg>
        </div>
      </button>
      <div className="absolute top-[20%] max-w-5xl flex-col justify-center space-y-4 px-8 md:top-[40%] md:px-24 lg:ml-14"></div>
    </div>
  )
}
