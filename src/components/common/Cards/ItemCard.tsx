import React from "react";
import { FiEdit2, FiTrash } from "react-icons/fi";

export interface ItemCardProps {
  productName: string;
  currentPrice: string;
  recentPrice: string;
  changePercentage: string;
  growthPositive?: boolean;
  onEdit?: () => void;
  onDelete?: () => void;
}

const ItemCard: React.FC<ItemCardProps> = ({
  productName,
  currentPrice,
  recentPrice,
  changePercentage,
  growthPositive = true,
  onEdit,
  onDelete,
}) => {
  return (
    <div className="bg-white shadow rounded-xl p-4 flex justify-between items-center mb-4">
      <div>
        <p className="text-sm font-semibold">Product Name</p>
        <h4 className="text-gray-500">{productName}</h4>
      </div>

      <div>
        <p className="text-sm font-semibold">Current Price</p>
        <h4 className="text-gray-500">{currentPrice}</h4>
      </div>

      <div>
        <p className="text-sm font-semibold">Recent Price</p>
        <h4 className="text-gray-500">{recentPrice}</h4>
      </div>

      <div>
        <p className="text-sm font-semibold">Item Growth</p>
        <h4 className={`${growthPositive ? "text-green-500" : "text-red-500"}`}>
          {changePercentage}
        </h4>
      </div>

      <div className="flex gap-3">
        <button onClick={onEdit} className="text-blue-500 hover:text-blue-700">
          <FiEdit2 />
        </button>
        {/* <button onClick={onDelete} className="text-red-500 hover:text-red-700">
          <FiTrash />
        </button> */}
      </div>
    </div>
  );
};

export default ItemCard;
