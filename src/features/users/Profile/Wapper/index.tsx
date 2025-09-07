import OutText from './OutText';
import InText from './InText';
import { wapper } from './Wapper.styles';

const Wapper = () => {
	return (
		<>
			<div css={wapper}>
				<OutText />
				<InText />
			</div>
		</>
	);
};
export default Wapper;
