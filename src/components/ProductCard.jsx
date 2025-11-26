
import React from "react";
import "../App.css";

// ProductCard expects: { id, name, price, image, isFavorite, onToggleFavorite }
export default function ProductCard({ id, name, price, image, isFavorite, onToggleFavorite }) {
	return (
		<div className="card">
			<img className="card-img" src={image} alt={name} />
			<div className="card-content">
				<h2 className="card-title">{name}</h2>
				<p className="card-price">${price}</p>
				<button
					className={`favorite-btn${isFavorite ? ' favorited' : ''}`}
					aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
					onClick={() => onToggleFavorite(id)}
				>
					{isFavorite ? '♥' : '♡'}
				</button>
			</div>
		</div>
	);
}
