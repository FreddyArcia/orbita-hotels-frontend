import React from 'react';
import styled, { css } from 'styled-components';
import { navigateTo } from '../../utils';
import { useLocation } from 'react-router-dom';

// Define the container for the tabs

const OuterContainer = styled.div`
    display: flex;
    justify-content: space-around;
    /* padding-right: 150px; */
    /* padding-top: 70px; */
    /* padding-bottom: 72px; */
    /* padding-left: 150px; */
    height: 15vh;
    align-items: center;
    
`
const Logo = styled.img`
    width: 248px;
    height: 38px;
`;

const TabContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  background: white;
  border-radius: 48px;
  overflow: hidden;
  padding: 3px 15px;
  gap: 5px;
  width: auto;
  min-height: 40px;
`;

const ButtonContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  width: 100%;
  padding: 0px 5px;
`;

interface TabProps {
  active: boolean;
}

// Define the individual tab
const Tab = styled.button<TabProps>`
  cursor: pointer;
  background: transparent;
  border: none;
  outline: none;
  transition: background-color 0.3s ease;
  border-bottom: 3px solid transparent; // Add this to maintain consistent height
  height: 25px;
  white-space: nowrap;
  padding: 0px 5px;

  &:hover {
      border-bottom: 2px solid #EBEDEE;
    }
    
    ${({ active }) =>
      active &&
      css`
        font-weight: bold;
        border-bottom: 2px solid #5EBBE3 !important;
        color: #171F23;
      `}
`;


// Define the structure for a tab with its navigation path
interface TabData {
  label: string;
  path: string;
}

interface NavBarProps {
  tabs: TabData[];
}

const NavBar: React.FC<NavBarProps> = ({ tabs }) => {
    const location = useLocation();


    const isActive = (path: string) => {
        // Get the part of the URL after the hash (#)
        const currentHash = location.pathname; // Get the fragment after the last '#'

        if (!currentHash) return false;
        
        // Compare normalized paths
        return currentHash === path;
    };
    


    return (
        <OuterContainer>
            <Logo src="../../src/assets/Orbita-logo.png" alt="Company Logo" />
            <TabContainer>
                {tabs.map((tab) => (
                    <ButtonContainer key={tab.label}>
                        <Tab
                        key={tab.label}
                        active={isActive(tab.path)}
                        onClick={() => {
                            navigateTo(tab.path)
                        }}
                        >
                        {tab.label}
                        </Tab>
                    </ButtonContainer>
                ))}
            </TabContainer>
        </OuterContainer>
    );
};

export default NavBar;