class Listener {
    constructor(playlistService, mailSender) {
        this._playlistService = playlistService;
        this._mailSender = mailSender;

        this.listen = this.listen.bind(this);
    }

    async listen(message) {
        try {
            console.log('Received message:', message.content.toString());
            const content = JSON.parse(message.content.toString());
            console.log('Parsed content:', content);
            
            const { owner, targetEmail } = content;
            
            if (!targetEmail) {
                console.error('targetEmail is missing from message:', content);
                return;
            }
            
            if (!owner) {
                console.error('owner is missing from message:', content);
                return;
            }
            
            const playlist = await this._playlistService.getPlaylists(owner);
            const result = await this._mailSender.sendEmail(targetEmail, JSON.stringify(playlist));
            console.log(`Email sent to ${targetEmail} with result:`, result);
        } catch (error) {
            console.error('Listener error:', error);
            throw error;
        }
    }
}

module.exports = Listener;