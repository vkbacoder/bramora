import { Routes, Route } from 'react-router-dom';

// Import all Admin & UI pages
import Home from '../pages/Admin/Dashboard/Home';
import UserProfiles from '../pages/UserProfiles';
import LineChart from '../pages/Admin/Charts/LineChart';
import BarChart from '../pages/Admin/Charts/BarChart';
import Calendar from '../pages/Calendar';
import BasicTables from '../pages/Admin/Tables/BasicTables';
import FormElements from '../pages/Admin/Forms/FormElements';
import Blank from '../pages/Blank';
import Alerts from '../pages/UiElements/Alerts';
import Avatars from '../pages/UiElements/Avatars';
import Badges from '../pages/UiElements/Badges';
import Buttons from '../pages/UiElements/Buttons';
import Images from '../pages/UiElements/Images';
import Videos from '../pages/UiElements/Videos';

export default function AdminRoutes() {
  return (
    <Routes>
      {/* Default route for /admin */}
      <Route index element={<Home />} />

      {/* Admin Pages */}
      <Route path="dashboard" element={<Home />} />
      <Route path="profile" element={<UserProfiles />} />
      <Route path="calendar" element={<Calendar />} />
      <Route path="blank" element={<Blank />} />
      <Route path="forms" element={<FormElements />} />
      <Route path="tables" element={<BasicTables />} />

      {/* Charts */}
      <Route path="charts/line" element={<LineChart />} />
      <Route path="charts/bar" element={<BarChart />} />

      {/* Ui Elements */}
      <Route path="ui/alerts" element={<Alerts />} />
      <Route path="ui/avatars" element={<Avatars />} />
      <Route path="ui/badge" element={<Badges />} />
      <Route path="ui/buttons" element={<Buttons />} />
      <Route path="ui/images" element={<Images />} />
      <Route path="ui/videos" element={<Videos />} />
    </Routes>
  );
}