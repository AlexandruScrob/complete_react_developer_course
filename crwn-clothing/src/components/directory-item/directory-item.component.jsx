import {
  BackgroundImage,
  Body,
  DirectoryItemcontainer,
} from "./directory-item.styles";

const DirectoryItem = ({ category }) => {
  const { imageUrl, title } = category;

  // NOTE we can use style variables in scss (custom styles)
  return (
    <DirectoryItemcontainer>
      <BackgroundImage
        imageUrl={imageUrl}
        // style={{
        //   backgroundImage: `url(${imageUrl})`,
        // }}
      />
      <Body>
        <h2>{title}</h2>
        <p>Shop Now</p>
      </Body>
    </DirectoryItemcontainer>
  );
};

export default DirectoryItem;
