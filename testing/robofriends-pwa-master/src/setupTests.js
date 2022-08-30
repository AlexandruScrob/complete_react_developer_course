// NOTE: https://stackoverflow.com/questions/64658031/which-enzyme-adapter-works-with-react-17
import { configure } from "enzyme";
import Adapter from "@wojtekmaj/enzyme-adapter-react-17";

configure({ adapter: new Adapter() });
