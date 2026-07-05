import React from 'react'
import FaceExpression from '../../Expression/components/FaceExpression'
import Player from '../components/Player'
import { useSong } from '../hooks/useSong'

const Home = () => {

    const { handleGetSong } = useSong()

    const handleExpressionScan = (expression) => {
        if (!expression) return
        const moodMap = {
            happy: "happy",
            sad: "sad",
            surprised: "surprised",
            neutral: "neutral"
        }
        const mappedMood = moodMap[expression.toLowerCase()] || "happy"
        handleGetSong({ mood: mappedMood })
    }

    return (
        <>
            <FaceExpression
                onClick={handleExpressionScan}
            />
            <Player />
        </>
    )
}

export default Home