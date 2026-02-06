const channelMapping = (site) => {
    return `case
                when lower(${site}) like 'search' then 'Search'
                when lower(${site}) like '%display%' then 'Display'
                when lower(${site}) like '%video%' then 'Video'
                when lower(${site}) like '%social%' then 'Social'
                when lower(${site}) like '%audio%' then 'Audio'
                else 'Other'
        end`
}

const channelTouchpoints = (touchpoints) => {
    return `countif(lower(${touchpoints}) like 'search') as search_touches
            countif(lower(${touchpoints}) like '%display%') as display_touches
            countif(lower(${touchpoints}) like '%video%') as video_touches
            countif(lower(${touchpoints}) like '%social%') as social_touches
            countif(lower(${touchpoints}) like '%audio%') as audio_touches`    
} 


module.exports = {
    channelMapping,
    channelTouchpoints
}