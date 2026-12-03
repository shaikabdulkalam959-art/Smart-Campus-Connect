import React, { useState } from 'react'

const AIAssistant = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      user: false,
      text: 'How can I check my attendance?',
    },
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)

  const predefinedResponses: any = {
    'How can I check my attendance?':
      'You can check your attendance by visiting the Dashboard page. Your attendance percentage is displayed prominently on your student/faculty dashboard.',
    'Where can I find study materials?':
      'Study materials are available on the Study Materials page. You can filter by subject or search for specific topics. Faculty can upload new materials.',
    'How do I register for events?':
      'You can register for events on the Events page. Browse the available events and click the "Register" button on any event you wish to attend. Duplicate registrations are prevented.',
    'How can I submit complaints?':
      'To submit a complaint, go to the Complaints page and click "Submit Complaint". Fill in the title, select a category, and write your description. Your complaint will be tracked and assigned a status.',
    'Where can I find announcements?':
      'Announcements are available on the Announcements page. You can filter by category or search for specific topics. Important announcements are pinned at the top.',
  }

  const handleSend = () => {
    if (!input.trim()) return
    setMessages([...messages, { id: Date.now(), user: true, text: input }])
    setInput('')
    setTyping(true)

    setTimeout(() => {
      const responseKey = input as keyof typeof predefinedResponses
      const response = predefinedResponses[responseKey] || 'I\'m sorry, I don\'t have an answer for that question. Please try one of the suggested questions below.'
      setMessages([...messages, { id: Date.now() + 1, user: false, text: response }])
      setTyping(false)
    }, 500)
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">AI Campus Assistant</h2>

      {/* Chat Area */}
      <div className="bg-white h-[400] p-6 rounded-lg shadow mb-6 flex flex-col">
        {typing && (
          <div className="flex mb-3">
            <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center mr-3">
              <span className="text-indigo-500 text-xs font-bold">AI</span>
            </div>
            <div className="bg-indigo-100 p-3 rounded max-w-80">
              Processing your question...
            </div>
          </div>
        )}
        {messages.map((msg: any) => (
          <div key={msg.id} className={`flex ${msg.user ? 'justify-end' : 'justify-start'} mb-3}`}>
            <div className={`${
              msg.user
                ? 'bg-indigo-600 text-white rounded-lg p-3 max-w-[80%] self-end'
                : 'bg-gray-100 text-gray-800 rounded-lg p-3 max-w-[80%] self-start'}
            `}>
              {msg.text}
            </div>
          </div>
        ))}
        {!messages.length && (
          <p className="text-gray-500 text-center py-8">Start by asking a question below.</p>
        )}
      </div>

      {/* Input Area */}
      <div className="bg-white p-6 rounded-lg shadow">
        <div className="flex gap-3">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask me anything..."
            className="flex-1 p-2 border rounded"
            disabled={typing}
          />
          <button
            onClick={handleSend}
            disabled={typing || !input.trim()}
            className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-500 transition"
          >
            {typing ? 'Sending...' : 'Send'}
          </button>
        </div>
        <div className="mt-4 text-sm text-gray-500">
          <p>Try asking:</p>
          <div className="grid grid-cols-3 gap-2 mt-2">
            <button
              onClick={() => setInput('How can I check my attendance?')}
              className="p-2 bg-gray-100 rounded hover:bg-indigo-100 text-sm cursor-pointer"
            >
              Attendance
            </button>
            <button
              onClick={() => setInput('Where can I find study materials?')}
              className="p-2 bg-gray-100 rounded hover:bg-indigo-100 text-sm cursor-pointer"
            >
              Materials
            </button>
            <button
              onClick={() => setInput('How do I register for events?')}
              className="p-2 bg-gray-100 rounded hover:bg-indigo-100 text-sm cursor-pointer"
            >
              Events
            </button>
          </div>
          <div className="grid grid-cols-3 gap-2 mt-2">
            <button
              onClick={() => setInput('How can I submit complaints?')}
              className="p-2 bg-gray-100 rounded hover:bg-indigo-100 text-sm cursor-pointer"
            >
              Complaints
            </button>
            <button
              onClick={() => setInput('Where can I find announcements?')}
              className="p-2 bg-gray-100 rounded hover:bg-indigo-100 text-sm cursor-pointer"
            >
              Announcements
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AIAssistant