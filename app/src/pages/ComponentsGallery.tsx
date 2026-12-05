import PageHead from "../components/PageHead";
import Buttons from "../sections/Buttons";
import Fields from "../sections/Fields";
import Choice from "../sections/Choice";
import Date from "../sections/Date";
import Table from "../sections/Table";
import Surfaces from "../sections/Surfaces";
import Navigation from "../sections/Navigation";
import Overlays from "../sections/Overlays";
import Feedback from "../sections/Feedback";
import Menus from "../sections/Menus";
import FormExtras from "../sections/FormExtras";
import MediaLayout from "../sections/MediaLayout";
import Customize from "../sections/Customize";
import Patterns from "../sections/Patterns";
import Agents from "../sections/Agents";

/** The gallery: the original single-page tour, now one route of the site. */
export default function ComponentsGallery() {
  return (
    <div className="gallery">
      <PageHead />
      <Buttons />
      <Fields />
      <Choice />
      <Date />
      <Table />
      <Surfaces />
      <Navigation />
      <Overlays />
      <Feedback />
      <Menus />
      <FormExtras />
      <MediaLayout />
      <Customize />
      <Patterns />
      <Agents />
    </div>
  );
}