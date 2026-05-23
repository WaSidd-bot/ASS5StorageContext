import { Button } from '@/components/Button';
import { useNavigate } from 'react-router';

const basePrice = 19.99;
const discountPerYear = 1;
const minimumPrice = 4.99;

function currentYear() {
    return new Date().getFullYear;
};

function calculateMoviePrice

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