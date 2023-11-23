import React from 'react';
import { demoAtom } from '../../store/demo';
import { useAtom } from 'jotai';
import DataGrid from '../../components/dataGrid';

export const Comparador: React.FC = () => {


    const [count] = useAtom(demoAtom);

    return (
    <>
        <h2>Comparator</h2>
        <div>
            <h1>Current Count: {count}</h1>
        </div>
        <DataGrid />
    </>
    );
};