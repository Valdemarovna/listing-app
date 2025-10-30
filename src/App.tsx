import React from 'react';
import Listing from './components/Listing/Listing';
import data from './data/etsy.json';
import './App.css';

interface ListingItem {
  listing_id: number;
  url: string;
  MainImage: {
    url_570xN: string;
  };
  title: string;
  currency_code: string;
  price: string;
  quantity: number;
}

function App() {
  return (
    <div className="App">
      <div className="container">
        <Listing items={data as ListingItem[]} />
      </div>
    </div>
  );
}

export default App;