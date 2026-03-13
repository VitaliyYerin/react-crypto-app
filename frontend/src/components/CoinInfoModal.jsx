import {Flex, Tag, Typography, Divider} from 'antd'
import CoinInfo from './CoinInfo';

function CoinInfoModal({ coin }) {
    
    return (
        <>
            <CoinInfo coin={coin} withSymbol/>
                <Divider />
                <Flex style={{gap: '1rem'}}>
                <Typography.Paragraph>
                    <Typography.Text strong style={{marginRight: '.2rem'}}>1 hour:</Typography.Text>
                    <Tag color={coin.priceChange1h > 0 ? 'green' : 'red'}>{ coin.priceChange1h }%</Tag>
                </Typography.Paragraph>
                <Typography.Paragraph>
                    <Typography.Text strong style={{marginRight: '.2rem'}}>1 day:</Typography.Text>
                    <Tag color={coin.priceChange1d > 0 ? 'green' : 'red'}>{ coin.priceChange1h }%</Tag>
                </Typography.Paragraph>
                <Typography.Paragraph>
                    <Typography.Text strong style={{marginRight: '.2rem'}}>1 week:</Typography.Text>
                    <Tag color={coin.priceChange1w > 0 ? 'green' : 'red'}>{ coin.priceChange1h }%</Tag>
                </Typography.Paragraph>
            </Flex>
            <Typography.Paragraph>
                <Typography.Text strong style={{marginRight: '.2rem'}}>Price:</Typography.Text>
                {coin.price.toFixed(2)}$
            </Typography.Paragraph>
            <Typography.Paragraph>
                <Typography.Text strong style={{marginRight: '.2rem'}}>Price BTC:</Typography.Text>
                {coin.priceBtc}
            </Typography.Paragraph>
            <Typography.Paragraph>
                <Typography.Text strong style={{marginRight: '.2rem'}}>Market Cap:</Typography.Text>
                {coin.marketCap}$
            </Typography.Paragraph>
            {coin.contractAddress && (
                <Typography.Paragraph>
                    <Typography.Text strong style={{marginRight: '.2rem'}}>Contract Address:</Typography.Text>
                    {coin.contractAddress}
                </Typography.Paragraph>
            )}
        </>
    )
}

export default CoinInfoModal;