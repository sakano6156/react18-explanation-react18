import { useSuspenseQuery } from '@tanstack/react-query';
import axios from 'axios';

const sleep = (ms: number): Promise<any> => {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

type Album = {
    userId: number;
    id: number;
    title: string;
}

const fetchAlbums = async (): Promise<Album[]> => {
    try {
        await sleep(5000);
        const res = await axios.get<Album[]>('https://jsonplaceholder.typicode.com/albums');
        return res.data;
    } catch (error) {
        // AxiosError を Error に変換して throw
        if (axios.isAxiosError(error)) {
            throw new Error(`API Error: ${error.response?.status}`);
        }
        throw error;
    };
}

const AlbumList = () => {
    const { data } = useSuspenseQuery<Album[]>({queryKey: ['albums'], queryFn: fetchAlbums})

  return (
    <div style={{ height: '300px', border: '2px solid gray', background: 'cornsilk', overflowY: 'scroll'}}>
        <h2>AlbumList</h2>
        {data?.map((album) => (
            <p key={album.id}>{album.title}</p>
        ))}
    </div>
)}

export default AlbumList