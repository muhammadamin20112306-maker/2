import React from 'react'

const Posts = () => {
  return (
    <div>
      <article className="max-w-xl mx-auto bg-white/80 dark:bg-slate-800/80 backdrop-blur p-6 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
        <header className="flex items-center gap-3 mb-4">
          <div className="h-12 w-12 rounded-full bg-gradient-to-br from-indigo-400 to-pink-400 flex items-center justify-center text-white text-xl font-bold">П</div>
          <div>
            <h1 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Hello everyone</h1>
            {author && (
              <p className="text-sm text-slate-500 dark:text-slate-400"></p>
            )}
          </div>
        </header>

        <p className="whitespace-pre-line text-slate-700 dark:text-slate-200 leading-relaxed">{content}</p>

        <footer className="mt-6 flex items-center justify-between text-sm text-slate-500 dark:text-slate-400">
          <span> Комментарии</span>
          <div className="flex items-center gap-3">
            <button className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-100 text-sm">Нравится</button>
            <button className="px-3 py-1 rounded-full border border-slate-200 dark:border-slate-700 text-sm">Поделиться</button>
          </div>
        </footer>
      </article>
    </div>
  )
}

export default Posts
