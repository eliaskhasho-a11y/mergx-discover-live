import Link from 'next/link'
export default function Nav(){return (<aside className='sidebar'><div className='brand'>MergX <span style={{opacity:.7}}>Discover</span></div><nav className='menu'><Link href='/' className='active'>Dashboard</Link><Link href='/discover'>Discover Trends</Link><Link href='/sources'>Datakällor</Link></nav></aside>) }
