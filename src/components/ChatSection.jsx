import { motion } from 'framer-motion';

export const ChatSection = ({ messages, messageInput, setMessageInput, sendMessage, messagesEndRef }) => {
  return (
    <div className="watch-chat">
      <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scroll">
        {messages.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="h-full flex items-center justify-center"
          >
            <p className="text-sm text-[var(--muted)]">No messages yet</p>
          </motion.div>
        ) : (
          messages.map((msg, idx) => {
            const isCurrentUser = msg.user === sessionStorage.getItem('username');
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className={`flex flex-col ${isCurrentUser ? 'items-end' : 'items-start'}`}
              >
                <p className={`text-xs font-semibold mb-1 ${isCurrentUser ? 'text-[var(--signal)] text-right' : 'text-gray-600 dark:text-gray-300 text-left'}`}>
                  {msg.user}
                </p>
                <motion.div
                  whileHover={{ scale: 1.01 }}
                  className={`rounded-lg px-3 py-2 w-fit max-w-[90%] ${isCurrentUser
                    ? 'watch-message-self'
                    : 'watch-message'
                    }`}
                >
                  <p className="text-sm">{msg.text}</p>
                  <p className="text-[11px] text-right opacity-80 mt-1">
                    {msg.time}
                  </p>
                </motion.div>
              </motion.div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t border-[var(--line)]">
        <div className="flex gap-2">
          <input
            type="text"
            value={messageInput}
            onChange={(e) => setMessageInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
            aria-label="Chat message" placeholder="Type a message…"
            className="watch-input min-w-0 flex-1 px-3 py-2 text-sm rounded-lg"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={sendMessage}
            className="studio-primary text-sm"
          >
            Send
          </motion.button>
        </div>
      </div>
    </div>
  );
};