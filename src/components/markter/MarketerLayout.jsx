import Navbar from './Navbar';
import Banner from './Banner';
import Content from './Content';

function MarketerLayout() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Banner />
      <Content />
    </div>
  );
}

export default MarketerLayout;
