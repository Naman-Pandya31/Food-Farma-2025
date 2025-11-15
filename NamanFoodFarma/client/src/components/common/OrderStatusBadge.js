import React from 'react';
import { getOrderStatusColor, getOrderStatusText } from '../../utils/helpers';

export const OrderStatusBadge = ({ status }) => {
  return (
    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getOrderStatusColor(status)}`}>
      {getOrderStatusText(status)}
    </span>
  );
};
