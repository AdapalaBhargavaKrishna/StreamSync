import { motion } from 'framer-motion';
import { ChatSection } from '../components/ChatSection';
import { UsersList } from '../components/UsersList';
import { VideoSearch } from '../components/VideoSearch';

import { VideoPlayer } from './VideoPlayer';
import userssvg from '../assets/users.svg';
import searchsvg from '../assets/search.svg';
import chatsvg from '../assets/chat.svg';

export const MobileView = ({
    activeMobileTab,
    setActiveMobileTab,
    youtubeVideo,
    handlePlayerReady,
    handleStateChange,
    messages,
    messageInput,
    setMessageInput,
    sendMessage,
    messagesEndRef,
    roomData,
    isHost,
    handleKick,
    activeTab,
    setActiveTab,
    youtubeSearch,
    setYoutubeSearch,
    fetchYouTubeVideos,
    youtubeURL,
    setYoutubeURL,
    handleAddVideo,
    searchVideos,
    setSearchVideos,
    setYoutubeVideo,
    socket,
    roomId
}) => {

    return (
        <motion.div
            initial="hidden"
            animate="visible"
            variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
            className="flex flex-col gap-4"
        >
            <VideoPlayer
                youtubeVideo={youtubeVideo}
                handlePlayerReady={handlePlayerReady}
                handleStateChange={handleStateChange}
                isHost={isHost}
            />

            <motion.div
                initial="hidden"
                animate="visible"
                variants={{ hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { duration: 0.3 } } }}
                className="studio-surface watch-sidebar"
            >
                <div className="watch-tabs" role="group" aria-label="Room activity">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setActiveMobileTab('chat')}
                            aria-pressed={activeMobileTab === 'chat'}
                        >
                            <img src={chatsvg} className="w-5 h-5" alt="Chat" />
                            <span className="font-medium">Chat</span>
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setActiveMobileTab('users')}
                            aria-pressed={activeMobileTab === 'users'}
                        >
                            <img src={userssvg} className="w-5 h-5" alt="Users" />
                            <span className="font-medium">Users</span>
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setActiveMobileTab('search')}
                            aria-pressed={activeMobileTab === 'search'}
                        >
                            <img src={searchsvg} className="w-5 h-5" alt="Search" />
                            <span className="font-medium">Search</span>
                        </motion.button>
                </div>

                {activeMobileTab === 'chat' && (
                    <ChatSection
                        messages={messages}
                        messageInput={messageInput}
                        setMessageInput={setMessageInput}
                        sendMessage={sendMessage}
                        messagesEndRef={messagesEndRef}
                    />
                )}

                {activeMobileTab === 'users' && (
                    <UsersList
                        roomData={roomData}
                        isHost={isHost}
                        handleKick={handleKick}
                    />
                )}

                {activeMobileTab === 'search' && (
                    <VideoSearch
                        activeTab={activeTab}
                        setActiveTab={setActiveTab}
                        youtubeSearch={youtubeSearch}
                        setYoutubeSearch={setYoutubeSearch}
                        fetchYouTubeVideos={fetchYouTubeVideos}
                        youtubeURL={youtubeURL}
                        setYoutubeURL={setYoutubeURL}
                        handleAddVideo={handleAddVideo}
                        searchVideos={searchVideos}
                        setSearchVideos={setSearchVideos}
                        setYoutubeVideo={setYoutubeVideo}
                        socket={socket}
                        roomId={roomId}
                    />
                )}
            </motion.div>
        </motion.div>
    );
};
