import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css";
import { useState } from 'react';

export default function SearchBox({ onSearch }) {
    let [city, setCity] = useState("");
    let [error, setError] = useState(false);

    let handleChange = (event) => {
        setCity(event.target.value);
    };

    let handleSubmit = async (event) => {
        event.preventDefault();
        setError(false);
        try {
            await onSearch(city);
            setCity("");
        }
        catch (err) {
            setError(true);
        }
    };

    return (
        <div className='SearchBox'>
            <form onSubmit={handleSubmit}>
                <TextField
                    onChange={handleChange}
                    id="city"
                    value={city}
                    label="City Name"
                    variant="outlined"
                    required/>

                <br></br>
                <br></br>

                <Button type='submit' variant="contained">
                    Search
                </Button>
                {error && <h3>Data not available for this location!</h3>}
            </form>
        </div>
    );
}