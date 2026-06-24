export default function getTime(timestamp) {
    const pastDate = new Date(timestamp);
    const currentDate = new Date();
    
    const msDifference = pastDate - currentDate;
    const hoursDifference = Math.round(msDifference / (1000 * 60 * 60));
    
    const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'always' });
    return rtf.format(hoursDifference, 'hour');
}