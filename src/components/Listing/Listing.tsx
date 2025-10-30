import React from 'react';
import styles from './Listing.module.css';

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

interface ListingProps {
  items: ListingItem[];
}

const Listing: React.FC<ListingProps> = ({ items }) => {
  const formatTitle = (title: string): string => {
    if (!title) return 'No title';
    const trimmedTitle = title.trim();
    if (trimmedTitle.length > 50) {
      return trimmedTitle.substring(0, 50) + '...';
    }
    return trimmedTitle;
  };

  const formatPrice = (currency: string, price: string): string => {
    if (!currency || !price) return 'Price not available';
    
    switch (currency) {
      case 'USD':
        return `$${price}`;
      case 'EUR':
        return `€${price}`;
      default:
        return `${price} ${currency}`;
    }
  };

  const getQuantityLevel = (quantity: number): string => {
    if (quantity <= 10) return styles.levelLow;
    if (quantity <= 20) return styles.levelMedium;
    return styles.levelHigh;
  };

  const getQuantityText = (quantity: number): string => {
    if (quantity <= 10) return `${quantity} left`;
    if (quantity <= 20) return `${quantity} left`;
    return `${quantity} left`;
  };

  if (!items || items.length === 0) {
    return <div className={styles['no-items']}>No items found</div>;
  }

  return (
    <div className={styles['item-list']}>
      {items.map((item) => (
        <div key={item.listing_id} className={styles.item}>
          <div className={styles['item-image']}>
            <a href={item.url} target="_blank" rel="noopener noreferrer">
              <img 
                src={item.MainImage?.url_570xN || 'https://via.placeholder.com/570xN/ccc/fff?text=No+Image'} 
                alt={item.title} 
              />
            </a>
          </div>
          <div className={styles['item-details']}>
            <p className={styles['item-title']}>{formatTitle(item.title)}</p>
            <div className={styles['item-info']}>
              <p className={styles['item-price']}>
                {formatPrice(item.currency_code, item.price)}
              </p>
              <p className={`${styles['item-quantity']} ${getQuantityLevel(item.quantity)}`}>
                {getQuantityText(item.quantity)}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Listing;