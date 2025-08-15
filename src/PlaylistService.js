const {Pool} =require('pg');

class PlaylistService {
    constructor() {
        this._pool = new Pool();
    }

    async getPlaylists(owner) {
        const query = {
      text: `
        SELECT DISTINCT p.id, p.name, u.username
        FROM playlists p
        LEFT JOIN users u ON p.owner = u.id
        WHERE p.owner = $1
        OR p.id IN (
          SELECT playlist_id 
          FROM collaborations 
          WHERE user_id = $1
        )
      `,
      values: [owner],
    };

        const result = await this._pool.query(query);
        return result.rows;
    }
}

module.exports = PlaylistService;