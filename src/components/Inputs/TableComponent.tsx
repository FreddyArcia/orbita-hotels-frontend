import React from 'react';
import { Table, TableBody, TableCell, TableHead, TableRow } from '@mui/material';
import './TableComponent.css'

// Additional imports and utility functions (like formatBoolean, formatList) might be required here

interface Item {
    room_name: string; 
    rate_price: number; 
    board_name: string; 
    cancelation_date: string;
    room_internal_id: number; 
    payment_type:string;
}
  
interface TableComponentProps {
    items: Item[];
    loading: boolean;
}

const TableComponent: React.FC<TableComponentProps> = ({ items, loading }) => {

  return (
    <Table className="table"> {/* Replace with your actual class name */}
      <TableHead>
        <TableRow>
          <TableCell>Room ID</TableCell>
          <TableCell>Name</TableCell>
          <TableCell>Pension</TableCell>
          <TableCell>Cancelation</TableCell>
          <TableCell>Price</TableCell>
          <TableCell>Payment Method</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {(!loading) && (
          items.map((item) => (
            <TableRow key={item.room_internal_id}>
              <TableCell>{item['room_internal_id']}</TableCell>
              <TableCell>{item['room_name']}</TableCell>
              <TableCell>{item['board_name']}</TableCell>
              <TableCell>{item['cancelation_date']}</TableCell>
              <TableCell>{item['rate_price']}</TableCell>
              <TableCell>{item['payment_type']}</TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );
};

export default TableComponent;