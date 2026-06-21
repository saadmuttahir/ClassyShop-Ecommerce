import { Link } from 'react-router-dom'
import logo from '../../assets/logo.svg'
import Badge from '@mui/material/Badge';
import { styled } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';
import { LiaShoppingCartSolid } from "react-icons/lia";
import { LuGitCompare } from "react-icons/lu";
import { IoMdHeartEmpty } from "react-icons/io";
import Tooltip from '@mui/material/Tooltip';
import Searchbox from './Searchbox';
import Navigation from '../Navigation/Navigation';
// import './Header.css'

function Header() {
  const StyledBadge = styled(Badge)(({ theme }) => ({
    '& .MuiBadge-badge': {
      right: -3,
      top: 13,
      border: `2px solid ${(theme.vars ?? theme).palette.background.paper}`,
      padding: '0 4px',
    },
  }));
  return ( 
    <header className='bg-white'>
      <div className='top-strip py-2 border-t-[1px]  border-gray-250 border-b-[1px]' > 
        <div className='container'>
          <div className='flex items-center justify-between'>
            <div className='col-1 w[50px]'>
              <p className=' text-[14px] font-[500] m-0'>Get upto 50% off new seasons style ,limited time only </p>
            </div>
            <div className='col-2 flex items-center justify-end '>
              <ul className='flex items-center gap-10'>
                <li className='list-none'>
                  <Link to="/help-center" className='text-[12px] link font-[500] transition'>Help Center{""}</Link>
                </li>
                <li>
                  <Link to="/order-tracking" className='text-[12px] link font-[500] transition'>Order Items</Link>

                </li>
              </ul>
            </div>
          </div>

        </div>
      </div>


      <div className='header py-4  py-3 border-gray-250 border-b-[1px]'>
        <div className='container flex items-center justify-between'>

          <div className='col-1 w-[25%]'>
            <Link to="/"><img src={logo} alt="Logo" className='w-48px h-12' /></Link>
          </div>

          <div className='col-2 w-[45%]'>
            <Searchbox />
          </div>

          <div className='col-3 w-[30%] flex items-center justify-between pl-20'> 
            <ul className='flex items-center gap-3'>
              <li className='list-none'>
                <Link to="/login" className='link transition text-[15px] font-[500]'>Log in</Link> |
                &nbsp;
                <Link to="/register" className='link transition text-[15px] font-[500]'>Register</Link>
              </li>
              <li>
                 <Tooltip title="Compare">
                  <IconButton aria-label="cart">
                    <StyledBadge badgeContent={4} color="secondary">
                      <LuGitCompare />
                    </StyledBadge>
                  </IconButton>
                 </Tooltip>
              </li>
              <li>
                  <Tooltip title="Wishlist">    
                <IconButton aria-label="cart">
                  <StyledBadge badgeContent={4} color="secondary">
                   <IoMdHeartEmpty />
                  </StyledBadge>
                </IconButton>
                  </Tooltip>
              </li>
              <li>
                    <Tooltip title="Cart">
                <IconButton aria-label="cart">
                  <StyledBadge badgeContent={4} color="secondary">
                    <LiaShoppingCartSolid />
                  </StyledBadge>
                </IconButton>
                    </Tooltip>
              </li>
            </ul>

          </div>
        </div>
      </div>

      <Navigation />
    </header>
  )
}

export default Header;