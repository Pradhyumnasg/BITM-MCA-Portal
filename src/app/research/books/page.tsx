'use client'

import { useState } from 'react'
import { BookOpen, ExternalLink, Calendar, Search, Globe, Bookmark } from 'lucide-react'

const bookDataByYear: Record<string, any[]> = {
  "2025-26": [
    {
      faculty: "Dr. Girish Kumar D",
      books: [
        {
          title: "PYTHON PROGRAMMING",
          publisher: "Amazon Kindle / Paperback",
          pubDate: "02/03/2026",
          month: "March 2026",
          isbn: "978-8119762736",
          link: "https://www.amazon.in/PYTHON-PROGRAMMING-Girish-Sangamesh-Jalade-ebook/dp/B0GQSQ4BGF"
        },
        {
          title: "Mastering Machine Learning with Python",
          publisher: "Amazon Books",
          pubDate: "07/03/2026",
          month: "March 2026",
          isbn: "978-8169077361",
          link: "https://www.amazon.in/Mastering-Machine-Learning-Python-Sangamesh/dp/8169077362"
        }
      ]
    }
  ],
  "2024-25": [
    {
      faculty: "Mrs. Sharvani V",
      books: [
        {
          title: "THE FUTURE OF BUSINESS ADMINISTRATION: INTEGRATING AI & DATA SCIENCE",
          publisher: "A2Z EduLearningHub",
          appNo: "202541018533",
          pubDate: "21/08/2024",
          month: "August 2024",
          isbn: "978-81-976277-1-2"
        }
      ]
    }
  ],
  "2023-24": [
    {
      faculty: "Mrs. Sharvani V",
      books: [
        {
          title: "AI STRATEGIES FOR BUSINESS LEADERS: FROM THEORY TO PRACTICE",
          publisher: "A2Z EduLearningHub",
          appNo: "202541098619",
          pubDate: "12/06/2024",
          month: "June 2024",
          isbn: "978-81-974681-1-7"
        }
      ]
    }
  ]
}

export default function BooksPage() {
  const [selectedYear, setSelectedYear] = useState("2025-26")
  const [searchTerm, setSearchTerm] = useState("")

  const rawList = bookDataByYear[selectedYear] || []

  const filteredData = rawList
    .map((group: any) => ({
      ...group,
      books: group.books.filter((b: any) =>
        b.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
        group.faculty.toLowerCase().includes(searchTerm.toLowerCase()) ||
        b.isbn.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }))
    .filter((group: any) => group.books.length > 0)

  return (
    <div className="min-h-screen bg-[#FFE5B4] pb-20 font-sans">
      
      {/* Hero Header */}
      <section className="bg-[#7c0014] pt-20 pb-28 relative overflow-hidden text-center">
        <div className="container mx-auto px-4 relative z-10">
          <span className="inline-block px-3 py-1 bg-white/10 text-orange-300 text-xs font-black uppercase tracking-widest rounded-full mb-4 border border-white/20">
            Authored Books & Textbooks
          </span>
          <h1 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight mb-4">
            Book <span className="text-orange-400">Publications</span>
          </h1>
          <p className="text-white/80 max-w-2xl mx-auto text-sm md:text-base font-medium">
            Published textbooks, monographs, and academic books authored by department faculty
          </p>
        </div>
      </section>

      {/* Controls Bar */}
      <section className="container mx-auto px-4 max-w-6xl -mt-8 relative z-20">
        <div className="bg-white rounded-3xl shadow-xl border border-gray-200 p-4 md:p-6 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Year Buttons */}
          <div className="flex bg-gray-100 p-1 rounded-2xl border border-gray-200">
            {["2025-26", "2024-25", "2023-24"].map((year) => (
              <button
                key={year}
                onClick={() => setSelectedYear(year)}
                className={`py-2 px-5 rounded-xl font-black text-xs uppercase tracking-wider transition-all ${
                  selectedYear === year 
                    ? "bg-[#7c0014] text-white shadow-md" 
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                {year}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-[350px]">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search book title, ISBN, author..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7c0014]/20 text-xs font-bold text-gray-900"
            />
          </div>

        </div>
      </section>

      {/* Books List */}
      <section className="container mx-auto px-4 max-w-6xl mt-8">
        <div className="bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100 text-xs font-black text-gray-500 uppercase tracking-wider">
                  <th className="px-6 py-4 w-1/3">Author / Faculty</th>
                  <th className="px-6 py-4">Book Publication Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-gray-700">
                {filteredData.length > 0 ? (
                  filteredData.map((item: any, idx: number) => (
                    <tr key={idx} className="hover:bg-indigo-50/20 transition-colors">
                      <td className="px-6 py-6 align-top font-bold text-gray-900">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-indigo-500/10 text-indigo-700 flex items-center justify-center font-black text-sm">
                            <BookOpen className="w-5 h-5 text-indigo-700" />
                          </div>
                          <div>
                            <h3 className="font-extrabold text-sm text-gray-900">{item.faculty}</h3>
                            <span className="text-[10px] bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded-full font-bold uppercase mt-1 inline-block">
                              {item.books.length} Books
                            </span>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-6 space-y-4">
                        {item.books.map((book: any, bIdx: number) => (
                          <div key={bIdx} className="p-4 bg-indigo-50/40 rounded-2xl border border-indigo-200 space-y-2">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="px-2.5 py-0.5 bg-indigo-700 text-white rounded-md text-[10px] font-black uppercase">
                                Book Publication
                              </span>
                              {book.isbn && (
                                <span className="text-[10px] font-bold text-indigo-900 bg-indigo-100 px-2 py-0.5 rounded-md">
                                  ISBN: {book.isbn}
                                </span>
                              )}
                              {book.month && (
                                <span className="text-[10px] font-bold text-gray-500 ml-auto">
                                  🗓 {book.month}
                                </span>
                              )}
                            </div>

                            <h4 className="text-xs md:text-sm font-black text-gray-900 leading-snug">
                              {book.title}
                            </h4>

                            <div className="flex items-center justify-between pt-1 border-t border-indigo-200/60 text-xs">
                              <span className="font-bold text-indigo-800 text-[11px]">
                                Publisher: {book.publisher}
                              </span>
                              {book.link && (
                                <a
                                  href={book.link}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-[10px] font-black text-blue-600 hover:underline flex items-center gap-1"
                                >
                                  View Book Listing ↗
                                </a>
                              )}
                            </div>
                          </div>
                        ))}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={2} className="py-16 text-center text-gray-500 text-xs font-bold">
                      No book publication entries found for {selectedYear}.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

    </div>
  )
}
