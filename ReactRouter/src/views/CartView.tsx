import { Button } from '@/components/Button';
import { useNavigate } from 'react-router';

const basePrice = 19.99;
const discountPerYear = 1;
const minimumPrice = 4.99;
const SampleMovies = [{ id: 4, title: "Oppenheimer", type: "movie", release_date: "2023-07-21"}];

function currentYear(): number {
    return new Date().getFullYear();
};

function calculateMoviePrice(releaseDate: Date | string): number {
    if(!releaseDate) {
        return basePrice;
    }

    const year = new Date(releaseDate).getFullYear();
    const age = currentYear() - year;
    return basePrice - age * discountPerYear;
};

export const CartView = () => {
    const navigate = useNavigate();

    return (
        <>
            <div>
                <table>
                    <tr>
                        <th>Item</th>
                        <th>Type</th>
                        <th>Price</th>
                        <th>Action</th>
                    </tr>
                </table>
            </div>
        </>
    );
};